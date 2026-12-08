import { contact } from '../data/profile';

/**
 * Prise de rendez-vous avec Cal.com, en fenêtre par-dessus le portfolio.
 * Le script de Cal.com n'est chargé qu'au premier clic : le site reste léger pour les autres visiteurs.
 * S'il ne se charge pas (bloqueur, hors ligne), la page de réservation s'ouvre à la place du portfolio :
 * un nouvel onglet ouvert après coup serait bloqué par le navigateur.
 */

type CalApi = ((...args: unknown[]) => void) & { loaded?: boolean; ns?: Record<string, CalApi>; q?: unknown[] };
declare global {
  interface Window {
    Cal?: CalApi;
  }
}

const EMBED_SRC = 'https://app.cal.com/embed/embed.js';
const NS = 'rdv';
// Couleur des créneaux choisis et du bouton de confirmation : l'olive des actions principales du site
const BRAND = { light: '#5a5e27', dark: '#8a913c' };

let loading: Promise<void> | null = null;
// Un clic à la fois : les clics répétés pendant le chargement sont ignorés
let opening = false;
// Au-delà, on considère que Cal.com ne répondra pas et on ouvre sa page directement
const TIMEOUT_MS = 8000;

/** Charge le script de Cal.com une seule fois, et prépare l'espace de noms du portfolio. */
function loadCal(): Promise<void> {
  if (loading) return loading;
  loading = new Promise<void>((resolve, reject) => {
    // File d'attente officielle de Cal.com : les appels faits avant le chargement sont rejoués ensuite
    const queue = (api: CalApi, args: unknown) => api.q!.push(args);
    const cal: CalApi = function (...args: unknown[]) {
      if (args[0] === 'init') {
        const ns = args[1] as string;
        const api: CalApi = function (...a: unknown[]) {
          queue(api, a);
        };
        api.q = [];
        cal.ns![ns] = cal.ns![ns] || api;
        queue(cal.ns![ns], args);
        queue(cal, ['initNamespace', ns]);
        return;
      }
      queue(cal, args);
    };
    cal.ns = {};
    cal.q = [];
    cal.loaded = true;
    window.Cal = cal;

    const script = document.createElement('script');
    script.src = EMBED_SRC;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      loading = null;
      reject(new Error('cal.com'));
    };
    document.head.appendChild(script);
    cal('init', NS, { origin: 'https://cal.com' });
  });
  return loading;
}

export function openBooking({ lang, theme }: { lang: 'fr' | 'en'; theme: 'light' | 'dark' }) {
  const fallback = () => {
    window.location.href = contact.bookingHref;
  };
  if (opening) return;
  opening = true;
  const timeout = new Promise<never>((_, reject) => window.setTimeout(() => reject(new Error('timeout')), TIMEOUT_MS));
  Promise.race([loadCal(), timeout])
    .then(() => {
      const cal = window.Cal!.ns![NS];
      // Une fenêtre déjà fermée n'est pas rouverte par Cal.com : on la retire pour ne pas les empiler
      document.querySelectorAll('cal-modal-box').forEach((box) => box.remove());
      cal('ui', {
        theme,
        cssVarsPerTheme: {
          light: { 'cal-brand': BRAND.light },
          // En sombre, le fond du calendrier reprend celui du portfolio, sans cadre blanc autour
          dark: { 'cal-brand': BRAND.dark, 'cal-bg': '#1c1b19', 'cal-bg-muted': '#262523' },
        },
        hideEventTypeDetails: false,
        layout: 'month_view',
      });
      cal('modal', { calLink: contact.booking, config: { layout: 'month_view', theme, locale: lang } });
    })
    .catch(fallback)
    .finally(() => {
      opening = false;
    });
}
