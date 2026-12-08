import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { CalendarDays, Download } from 'lucide-react';
import ChatMessage from './components/ChatMessage';
import PromptInput from './components/PromptInput';
import PrototypeViewer from './components/PrototypeViewer';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import { downloadCV } from './lib/downloadCV';

// Le CV et le Design System ne se chargent qu'à l'ouverture : l'accueil reste léger.
const CVPage = lazy(() => import('./components/CVPage'));
const DesignSystem = lazy(() => import('./components/DesignSystem'));
import WelcomeScreen from './components/WelcomeScreen';
import { COVENANT_PROTOTYPE, flowStrings } from './data/covenantFlow';
import { dsStrings } from './data/dsStrings';
import { ui } from './data/i18n';
import { getIntent, loadAnswers } from './data/knowledgeBase';
import { contact, personalProjects, projects } from './data/profile';

/** Tous les projets ouvrables depuis le menu : missions, puis projets personnels. */
const allProjects = [...projects, ...personalProjects];
import { useChat } from './hooks/useChat';
import { useLang } from './hooks/useLang';
import { useTheme } from './hooks/useTheme';
import { openBooking } from './lib/booking';
import { LangContext, setInert, useMedia } from './lib/a11y';
import type { ActionId, ModelId } from './types';

/** Documents qui s'ouvrent dans un onglet, à côté de la conversation. */
type DocId = 'cv' | 'ds';
type View = 'chat' | DocId;

/** La page Design System a sa propre adresse, pour pouvoir être partagée. */
const DS_HASH = '#design-system';
const startsOnDs = () => window.location.hash === DS_HASH;

export default function App() {
  const [lang, setLang] = useLang();
  const [theme, setTheme] = useTheme();
  const [model, setModel] = useState<ModelId>('standard');
  const [docs, setDocs] = useState<DocId[]>(() => (startsOnDs() ? ['ds'] : []));
  const [view, setView] = useState<View>(() => (startsOnDs() ? 'ds' : 'chat'));
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [activeProject, setActiveProject] = useState<string | null>(null);
  const [prototype, setPrototype] = useState<'covenant' | null>(null);

  const t = ui[lang];
  const chat = useChat(lang, model);
  const scroller = useRef<HTMLDivElement>(null);
  const stick = useRef(true);
  const mainRef = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const isDesktop = useMedia('(min-width: 768px)');
  const [announce, setAnnounce] = useState('');

  // Les réponses se chargent juste après le premier affichage ; les visuels des études de cas,
  // quand le navigateur n’a rien d’autre à faire
  useEffect(() => {
    void loadAnswers();
    const load = () => void import('./components/CaseVisuals');
    const w = window as Window & { requestIdleCallback?: (cb: () => void) => number };
    if (w.requestIdleCallback) w.requestIdleCallback(load);
    else window.setTimeout(load, 2000);
  }, []);

  // Fin d'une réponse : une annonce courte pour les lecteurs d'écran (le texte, lui, s'écrit sans être lu mot à mot)
  const wasStreaming = useRef(false);
  useEffect(() => {
    if (wasStreaming.current && !chat.isStreaming) setAnnounce(t.answerReady);
    if (chat.isStreaming) setAnnounce('');
    wasStreaming.current = chat.isStreaming;
  }, [chat.isStreaming, t.answerReady]);

  // Tiroir mobile ouvert : le reste de la page devient inerte ; à la fermeture, le focus revient au bouton menu
  const drawerWasOpen = useRef(false);
  useEffect(() => {
    setInert(mainRef.current, drawerOpen && !isDesktop);
    if (drawerWasOpen.current && !drawerOpen && !isDesktop) menuButton.current?.focus();
    drawerWasOpen.current = drawerOpen;
  }, [drawerOpen, isDesktop]);

  // Auto-scroll tant que l'utilisateur reste en bas de la conversation
  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    if (chat.messages.length === 0) el.scrollTop = 0;
    else if (stick.current) el.scrollTop = el.scrollHeight;
  }, [chat.messages, chat.stream]);

  // L'adresse suit l'onglet Design System, et l'onglet suit l'adresse (lien collé, retour arrière)
  useEffect(() => {
    const onHash = () => {
      if (window.location.hash === DS_HASH) {
        setDocs((d) => (d.includes('ds') ? d : [...d, 'ds']));
        setView('ds');
      }
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  useEffect(() => {
    const url = view === 'ds' ? DS_HASH : window.location.pathname + window.location.search;
    window.history.replaceState(null, '', url);
  }, [view]);

  const onScroll = () => {
    const el = scroller.current;
    if (el) stick.current = el.scrollHeight - el.scrollTop - el.clientHeight < 120;
  };

  const openDoc = useCallback((id: DocId) => {
    setDrawerOpen(false);
    setDocs((d) => (d.includes(id) ? d : [...d, id]));
    setView(id);
  }, []);
  const closeDoc = useCallback((id: DocId) => {
    setDocs((d) => d.filter((x) => x !== id));
    setView((v) => (v === id ? 'chat' : v));
  }, []);
  const openCV = useCallback(() => openDoc('cv'), [openDoc]);
  const openDesignSystem = useCallback(() => openDoc('ds'), [openDoc]);
  const openPrototype = useCallback((id: 'covenant') => setPrototype(id), []);
  const closePrototype = useCallback(() => setPrototype(null), []);

  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  /** Écrire à Anne-Sophie ouvre directement la messagerie de la personne. */
  const openEmail = useCallback(() => {
    setDrawerOpen(false);
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(t.emailSubject)}`;
  }, [t.emailSubject]);

  /** Prendre rendez-vous ouvre le calendrier Cal.com d'Anne-Sophie par-dessus le portfolio. */
  const openBookingModal = useCallback(() => {
    setDrawerOpen(false);
    openBooking({ lang, theme });
  }, [lang, theme]);

  const newChat = () => {
    chat.reset();
    setView('chat');
    setActiveProject(null);
    setDrawerOpen(false);
  };

  const openProject = (id: string) => {
    const project = allProjects.find((p) => p.id === id);
    if (!project) return;
    setView('chat');
    chat.reset();
    // Une étude de cas se lit depuis le haut : pas de défilement automatique
    const intent = getIntent(project.intentId);
    stick.current = !(intent.flow || intent.anchors);
    setActiveProject(id);
    setDrawerOpen(false);
    chat.askIntent(project.intentId);
  };

  const send = (text: string) => {
    stick.current = true;
    // Une commande répond dans la conversation, comme une question : la réponse propose ensuite d'ouvrir le CV, l'email ou le Design System
    chat.askText(text);
  };

  const chatAskIntent = chat.askIntent;
  const askIntent = useCallback(
    (id: string) => {
      setView('chat');
      stick.current = true;
      chatAskIntent(id);
    },
    [chatAskIntent],
  );

  const onAction = useCallback(
    (a: ActionId) => (a === 'cv' ? openCV() : a === 'booking' ? openBookingModal() : openEmail()),
    [openCV, openBookingModal, openEmail],
  );

  const first = chat.messages[0];
  const sessionTitle = activeProject
    ? allProjects.find((p) => p.id === activeProject)!.title[lang]
    : first?.role === 'user'
      ? (first.text ?? getIntent(first.questionOf ?? '').question[lang])
      : t.newSession;

  const docLabel: Record<DocId, string> = { cv: t.cv.tab, ds: dsStrings[lang].title };

  return (
    <LangContext.Provider value={lang}>
    <div className="app-frame relative flex h-dvh overflow-hidden bg-bg text-ink">
      {/* Lien d'évitement : au clavier, on va droit au contenu sans traverser la barre latérale */}
      <a href="#main" className="skip-link">
        {t.skipToContent}
      </a>
      {/* Annonces pour les lecteurs d'écran (fin de réponse) */}
      <p role="status" className="sr-only">
        {announce}
      </p>
      <Sidebar
        t={t}
        lang={lang}
        theme={theme}
        open={drawerOpen}
        collapsed={collapsed}
        activeProject={view === 'chat' ? activeProject : null}
        onClose={closeDrawer}
        onNew={newChat}
        onProject={openProject}
        onDesignSystem={openDesignSystem}
        designSystemActive={view === 'ds'}
        onCV={openCV}
        onEmail={openEmail}
        onBooking={openBookingModal}
        setLang={setLang}
        setTheme={setTheme}
      />

      <main ref={mainRef} id="main" tabIndex={-1} className="app-page relative z-10 flex min-w-0 flex-1 flex-col outline-none">
        <TopBar
          t={t}
          title={sessionTitle}
          model={model}
          setModel={setModel}
          onMenu={() => setDrawerOpen(true)}
          menuButtonRef={menuButton}
          onToggleSidebar={() => setCollapsed((c) => !c)}
          chatActive={view === 'chat'}
          onSelectChat={() => setView('chat')}
          docTabs={docs.map((id) => ({
            id,
            label: docLabel[id],
            active: view === id,
            closeLabel: `${t.close} — ${docLabel[id]}`,
            onSelect: () => setView(id),
            onClose: () => closeDoc(id),
          }))}
          docAction={
            view === 'cv' ? (
              <button onClick={downloadCV} className="btn-primary !px-4 !py-2" title={t.cv.downloadHint}>
                <span className="hidden sm:inline">{t.cv.download}</span>
                <span className="sm:hidden">PDF</span>
                <Download size={16} aria-hidden />
              </button>
            ) : undefined
          }
        />

        {view === 'ds' ? (
          <Suspense fallback={null}>
            <DesignSystem lang={lang} t={t} />
          </Suspense>
        ) : (
          <div ref={scroller} onScroll={onScroll} className="relative z-10 min-h-0 flex-1 overflow-y-auto overflow-x-hidden">
            {view === 'cv' ? (
              <Suspense fallback={null}>
                <CVPage t={t} lang={lang} />
              </Suspense>
            ) : chat.messages.length === 0 ? (
              <WelcomeScreen lang={lang} t={t} onPick={askIntent} />
            ) : (
              <section aria-labelledby="chat-heading" className="mx-auto w-full max-w-3xl space-y-7 px-4 pb-24 pt-8 sm:px-6 md:pb-8">
                <h1 id="chat-heading" className="sr-only">
                  {t.chatHeading}
                </h1>
                {chat.messages.map((m, i) => (
                  <ChatMessage
                    key={m.id}
                    message={m}
                    lang={lang}
                    t={t}
                    streamCount={chat.stream?.id === m.id ? chat.stream.count : null}
                    isLast={i === chat.messages.length - 1}
                    onAction={onAction}
                    onFollowUp={askIntent}
                    onOpenPrototype={openPrototype}
                    onOpenDesignSystem={openDesignSystem}
                  />
                ))}
              </section>
            )}
          </div>
        )}

        {view === 'chat' && <PromptInput t={t} isStreaming={chat.isStreaming} onSend={send} onStop={chat.stop} />}

        {/* Sur mobile, la prise de rendez-vous reste à portée de pouce, au-dessus de la zone de question */}
        {view !== 'ds' && (
          <button
            onClick={openBookingModal}
            aria-label={t.bookCall}
            title={t.bookCall}
            className={`btn-primary fab-booking md:hidden ${view === 'chat' ? 'bottom-[88px]' : 'bottom-5'}`}
          >
            <CalendarDays size={20} strokeWidth={2.25} aria-hidden />
          </button>
        )}
      </main>

      {prototype && (
        <PrototypeViewer
          src={COVENANT_PROTOTYPE}
          title={flowStrings[lang].viewerTitle}
          note={flowStrings[lang].viewerNote}
          restartLabel={flowStrings[lang].restart}
          desktopHint={flowStrings[lang].desktopHint}
          closeLabel={t.close}
          onClose={closePrototype}
        />
      )}
    </div>
    </LangContext.Provider>
  );
}
