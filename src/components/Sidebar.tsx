import { useEffect, useRef, useState } from 'react';
import { ArrowDownToLine, CalendarDays, ChevronDown, Folder, FolderOpen, Linkedin, Mail, Moon, Phone, Plus, Sun, X } from 'lucide-react';
import type { UIStrings } from '../data/i18n';
import { contact, personalProjects, projects } from '../data/profile';
import type { Lang, Theme } from '../types';
import { setInert, useMedia } from '../lib/a11y';
import Avatar from './Avatar';
import NewTabHint from './NewTabHint';

interface Props {
  t: UIStrings;
  lang: Lang;
  theme: Theme;
  /** Drawer mobile ouvert */
  open: boolean;
  /** Sidebar repliée sur desktop */
  collapsed: boolean;
  activeProject: string | null;
  onClose: () => void;
  onNew: () => void;
  onProject: (id: string) => void;
  onDesignSystem: () => void;
  /** L'onglet Design System est affiché */
  designSystemActive: boolean;
  onCV: () => void;
  onEmail: () => void;
  onBooking: () => void;
  setLang: (l: Lang) => void;
  setTheme: (t: Theme) => void;
}

function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: React.ReactNode }[];
  onChange: (v: T) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-1 rounded-full border border-line p-0.5">
      {options.map((o) => (
        <button
          key={o.value}
          onClick={() => onChange(o.value)}
          aria-pressed={value === o.value}
          className={`t-all flex flex-1 items-center justify-center gap-1.5 rounded-full px-2 py-1.5 text-xs font-semibold ${
            value === o.value ? 'bg-ink text-bg' : 'text-muted hover:text-ink'
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="eyebrow flex items-center gap-3 text-muted">
      <span className="shrink-0">{children}</span>
      <span className="h-px flex-1 bg-line" aria-hidden />
    </p>
  );
}

interface FolderItem {
  id: string;
  title: string;
  tag: string;
  active: boolean;
  onClick: () => void;
}

/** Un dossier de projets : un titre repliable (icône, nom, nombre, chevron) et ses projets numérotés. */
function ProjectFolder({ id, label, open, onToggle, items }: { id: string; label: string; open: boolean; onToggle: () => void; items: FolderItem[] }) {
  const Icon = open ? FolderOpen : Folder;
  return (
    <div>
      <button
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={id}
        className="t-all -mx-2 flex w-[calc(100%+1rem)] items-center gap-2.5 rounded-2xl px-2 py-2 text-left hover:bg-surface-2"
      >
        <Icon size={15} className="shrink-0 text-accent-text" aria-hidden />
        <span className="min-w-0 flex-1 truncate text-[13.5px] font-medium text-ink">{label}</span>
        <span className="text-[11px] font-normal text-muted">{items.length}</span>
        <ChevronDown size={15} className={`t-all shrink-0 text-muted ${open ? 'rotate-180' : ''}`} aria-hidden />
      </button>
      {open && (
        <ul id={id} className="-mx-2 mt-1 pl-3">
          {items.map((it, i) => (
            <li key={it.id}>
              <button
                onClick={it.onClick}
                aria-current={it.active ? 'page' : undefined}
                className={`t-all group flex w-full items-baseline gap-3 rounded-2xl px-2 py-2.5 text-left ${
                  it.active ? 'bg-surface-2' : 'hover:bg-surface-2'
                }`}
              >
                <span
                  className={`t-all w-6 shrink-0 font-display text-[13px] font-medium italic leading-none ${
                    it.active ? 'text-vermillion' : 'text-accent-text'
                  }`}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="min-w-0">
                  <span className={`block text-[13.5px] leading-snug text-ink ${it.active ? 'font-semibold' : 'font-normal'}`}>{it.title}</span>
                  <span className="mt-1 block text-[11px] font-normal text-muted">{it.tag}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function Sidebar(p: Props) {
  const { t, lang } = p;
  // Un seul dossier ouvert à la fois, pour garder le menu lisible : les projets professionnels par défaut
  const [openFolder, setOpenFolder] = useState<'work' | 'personal' | null>('work');
  const activeWork = projects.some((pr) => pr.id === p.activeProject);
  const activePersonal = p.designSystemActive || personalProjects.some((pr) => pr.id === p.activeProject);
  // Le dossier du projet affiché s'ouvre de lui-même, mais reste repliable à la main
  useEffect(() => {
    if (activeWork) setOpenFolder('work');
  }, [activeWork]);
  useEffect(() => {
    if (activePersonal) setOpenFolder('personal');
  }, [activePersonal]);
  const toggle = (f: 'work' | 'personal') => setOpenFolder((o) => (o === f ? null : f));

  const workItems: FolderItem[] = projects.map((pr) => ({
    id: pr.id,
    title: pr.title[lang],
    tag: pr.tag[lang],
    active: p.activeProject === pr.id,
    onClick: () => p.onProject(pr.id),
  }));
  const personalItems: FolderItem[] = [
    { id: 'ds', title: t.dsProject.title, tag: t.dsProject.tag, active: p.designSystemActive, onClick: p.onDesignSystem },
    ...personalProjects.map((pr) => ({
      id: pr.id,
      title: pr.title[lang],
      tag: pr.tag[lang],
      active: p.activeProject === pr.id,
      onClick: () => p.onProject(pr.id),
    })),
  ];

  // Une barre masquée (tiroir fermé sur mobile, barre repliée sur ordinateur) sort du parcours clavier
  // et des lecteurs d'écran ; à l'ouverture du tiroir, le focus va sur son bouton de fermeture.
  const isDesktop = useMedia('(min-width: 768px)');
  const hidden = isDesktop ? p.collapsed : !p.open;
  const asideRef = useRef<HTMLElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => setInert(asideRef.current, hidden), [hidden]);
  useEffect(() => {
    if (isDesktop || !p.open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && p.onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isDesktop, p.open, p.onClose]);

  return (
    <>
      {/* Overlay mobile */}
      <div
        onClick={p.onClose}
        aria-hidden
        className={`t-all fixed inset-0 z-30 bg-[var(--overlay)] md:hidden ${p.open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
      />
      <aside
        ref={asideRef}
        aria-label="Navigation"
        data-collapsed={p.collapsed ? 'true' : undefined}
        className={`app-sidebar t-all fixed inset-y-0 left-0 z-40 flex w-[304px] max-w-[88vw] shrink-0 flex-col border-r border-line bg-sidebar md:relative md:z-10 md:max-w-none ${
          p.open ? 'translate-x-0' : '-translate-x-full'
        } md:translate-x-0 ${p.collapsed ? 'md:-ml-[304px]' : 'md:ml-0'}`}
      >
        {/* Header */}
        <div className="px-5 pb-4 pt-5">
          <div className="flex items-center gap-3">
            <Avatar size={56} />
            <div className="min-w-0 flex-1">
              <p className="truncate font-display text-[17px] font-semibold leading-tight tracking-[-0.02em] text-ink">{contact.name}</p>
              <p className="tag mt-1 !inline-block max-w-full !rounded-xl !whitespace-normal leading-snug bg-olive-tint text-olive-text">
                {/* Une spécialité par ligne ; la virgule masquée garde la pause pour les lecteurs d'écran */}
                {t.role.split(' · ').map((part, i) => (
                  <span key={part} className="block">
                    {i > 0 && <span className="sr-only">, </span>}
                    {part}
                  </span>
                ))}
              </p>
            </div>
            <button ref={closeRef} onClick={p.onClose} aria-label={t.closeMenu} className="icon-btn md:hidden">
              <X size={18} aria-hidden />
            </button>
          </div>
          <button
            onClick={p.onNew}
            className="btn-secondary mt-5 w-full !justify-between !py-2 !pl-4 !pr-2"
          >
            {t.newChat}
            <span className="icon-chip bg-olive text-olive-fg">
              <Plus size={14} strokeWidth={2.5} aria-hidden />
            </span>
          </button>
        </div>

        {/* Projets : deux dossiers repliables, un seul ouvert à la fois */}
        <nav className="min-h-0 flex-1 space-y-1 overflow-y-auto px-5 pb-3">
          <ProjectFolder id="work-projects" label={t.caseStudies} open={openFolder === 'work'} onToggle={() => toggle('work')} items={workItems} />
          <ProjectFolder id="personal-projects" label={t.personalProjects} open={openFolder === 'personal'} onToggle={() => toggle('personal')} items={personalItems} />
        </nav>

        {/* Accès rapide & contact */}
        <div className="px-5 pb-5">
          <SectionLabel>{t.quickAccess}</SectionLabel>
          <div className="mt-3 space-y-2">
            {/* Rendez-vous, l'action principale, et l'email en bouton-icône sur la même ligne */}
            <div className="flex gap-2">
              <button onClick={p.onBooking} className="btn-primary min-w-0 flex-1 !justify-between !py-2 !pl-4 !pr-2">
                {t.bookCall}
                <span className="icon-chip bg-olive-fg text-olive">
                  <CalendarDays size={13} strokeWidth={2.25} aria-hidden />
                </span>
              </button>
              <button
                onClick={p.onEmail}
                aria-label={t.contactEmail}
                title={t.contactEmail}
                className="btn-secondary !h-11 !w-11 shrink-0 !p-0"
              >
                <Mail size={17} strokeWidth={2} aria-hidden />
              </button>
            </div>
            <button onClick={p.onCV} className="btn-secondary btn-socle-accent w-full !justify-between !py-2 !pl-4 !pr-2">
              {t.viewCV}
              <span className="icon-chip bg-accent text-accent-fg">
                <ArrowDownToLine size={14} strokeWidth={2.25} aria-hidden />
              </span>
            </button>
          </div>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
            <a
              href={contact.linkedinHref}
              target="_blank"
              rel="noopener noreferrer"
              className="t-all inline-flex items-center gap-1.5 hover:text-ink"
            >
              <Linkedin size={13} className="text-accent-text" aria-hidden /> LinkedIn
              <NewTabHint />
            </a>
            <a href={contact.phoneHref} className="t-all inline-flex items-center gap-1.5 hover:text-ink">
              <Phone size={13} className="text-accent-text" aria-hidden /> {contact.phone}
            </a>
          </div>

          {/* Contrôles */}
          <div className="mt-4 flex gap-2">
            <Segmented
              label={t.language}
              value={lang}
              onChange={p.setLang}
              options={[
                // Le code visible est lu, suivi du nom complet de la langue, dans sa propre langue
                { value: 'fr', label: <>FR<span className="sr-only" lang="fr">, Français</span></> },
                { value: 'en', label: <>EN<span className="sr-only" lang="en">, English</span></> },
              ]}
            />
            <Segmented
              label={t.theme}
              value={p.theme}
              onChange={p.setTheme}
              options={[
                // « Light » et « Dark » restent en anglais dans les deux langues : on le signale aux lecteurs d'écran
                { value: 'light', label: <><span lang="en">{t.light}</span> <Sun size={12} className="text-vermillion" aria-hidden /></> },
                { value: 'dark', label: <><span lang="en">{t.dark}</span> <Moon size={12} className="text-vermillion" aria-hidden /></> },
              ]}
            />
          </div>
        </div>
      </aside>
    </>
  );
}
