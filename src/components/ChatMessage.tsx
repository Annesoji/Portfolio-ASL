import { lazy, memo, Suspense, type ComponentType, type ReactNode } from 'react';
import { ArrowUpRight, CalendarDays, FileText, LayoutGrid, Mail, Play, Square } from 'lucide-react';
import { dsStrings } from '../data/dsStrings';
import { covenantBoard, flowStrings } from '../data/covenantFlow';
import { grdfBoard, grdfStrings } from '../data/grdfFlow';
import { uxBoard } from '../data/uxFlow';
import { getAnswerText, getIntent } from '../data/knowledgeBase';
import type { UIStrings } from '../data/i18n';
import { splitWords } from '../lib/matcher';
import type { ActionId, Lang, Message } from '../types';
import Markdown from './Markdown';
import Avatar from './Avatar';
import { scrollBehavior } from '../lib/a11y';
import SectionNav, { type SectionLink } from './SectionNav';

// L'aperçu du skill embarque ses fichiers : il ne se charge que dans la réponse qui le montre.
const SkillPreview = lazy(() => import('./SkillPreview'));

// Les visuels des études de cas ne servent que dans ces réponses : ils ne pèsent pas sur l'accueil.
// App les précharge quand le navigateur est inactif, pour qu'ils soient prêts au premier clic.
type CaseModule = typeof import('./CaseVisuals');
function fromCase<P extends object>(pick: (m: CaseModule) => ComponentType<P>) {
  return lazy(() => import('./CaseVisuals').then((m) => ({ default: pick(m) })));
}
const FlowBoard = lazy(() => import('./FlowBoard'));
const RepoMap = lazy(() => import('./RepoMap'));
const BloomScreens = fromCase((m) => m.BloomScreens);
const BloomShot = fromCase((m) => m.BloomShot);
const FigureTiles = fromCase((m) => m.FigureTiles);
const PrincipleCards = fromCase((m) => m.PrincipleCards);
const GrdfCompare = fromCase((m) => m.GrdfCompare);
const GrdfGallery = fromCase((m) => m.GrdfGallery);
const GrdfPrototype = fromCase((m) => m.GrdfPrototype);
const RebrandScreens = fromCase((m) => m.RebrandScreens);
const RebrandShot = fromCase((m) => m.RebrandShot);
const RelaySteps = fromCase((m) => m.RelaySteps);
const RoleCards = fromCase((m) => m.RoleCards);
const SkillLessons = fromCase((m) => m.SkillLessons);
const SkillTest = fromCase((m) => m.SkillTest);
const VitalizDecision = fromCase((m) => m.VitalizDecision);
const VitalizePrototype = fromCase((m) => m.VitalizePrototype);
const VitalizeShot = fromCase((m) => m.VitalizeShot);

/** Chaque visuel charge à son rythme, sans bloquer le texte de la réponse. */
const lazyBlock = (node: ReactNode) => <Suspense fallback={null}>{node}</Suspense>;

interface Props {
  message: Message;
  lang: Lang;
  t: UIStrings;
  /** Nombre de mots affichés si ce message est en cours de streaming */
  streamCount: number | null;
  isLast: boolean;
  onAction: (a: ActionId) => void;
  onFollowUp: (intentId: string) => void;
  onOpenPrototype: (id: 'covenant') => void;
  onOpenDesignSystem: () => void;
}

function ChatMessage({ message, lang, t, streamCount, isLast, onAction, onFollowUp, onOpenPrototype, onOpenDesignSystem }: Props) {
  if (message.role === 'user') {
    const text = message.text ?? getIntent(message.questionOf ?? '').question[lang];
    return (
      <div className="rise flex justify-end">
        <div className="max-w-[85%] whitespace-pre-wrap break-words rounded-3xl rounded-br-md bg-bubble px-5 py-3 text-[15px] leading-relaxed text-bubble-fg">
          <span className="sr-only">{t.you}{lang === 'fr' ? '\u00a0: ' : ': '}</span>
          {text}
        </div>
      </div>
    );
  }

  const intent = getIntent(message.intentId);
  // La langue de la réponse suit celle de la question quand elle est claire
  const aLang = message.lang ?? lang;
  const full = getAnswerText(message.intentId, aLang, message.model);
  const streaming = streamCount !== null;
  const limit = streaming ? streamCount : message.stoppedAt;
  const visible = limit === undefined || limit === null ? full : splitWords(full).slice(0, limit).join('');
  const complete = !streaming && message.stoppedAt === undefined;
  const thinking = streaming && streamCount === 0;

  // Une seule action pleine : le rendez-vous s'il est proposé, sinon l'email, sinon la première
  const mainAction = (['booking', 'email'] as const).find((x) => intent.actions?.includes(x)) ?? intent.actions?.[0];

  // Le parcours est inséré dans le texte (ligne [[flow]]) ; à défaut, il ouvre la réponse
  const flowInText = full.includes('[[flow]]');
  const flowBoard = intent.flow ? lazyBlock(
    <FlowBoard
      id={`${message.id}-flow`}
      lang={lang}
      board={intent.flow === 'covenant' ? covenantBoard : intent.flow === 'grdf' ? grdfBoard : uxBoard}
      cta={
        intent.flow === 'covenant'
          ? { label: flowStrings[lang].open, onClick: () => onOpenPrototype('covenant') }
          : intent.flow === 'grdf'
            ? { label: grdfStrings[lang].open, onClick: () => document.getElementById(`${message.id}-proto`)?.scrollIntoView({ behavior: scrollBehavior(), block: 'start' }) }
            : undefined
      }
    />,
  ) : null;

  // Barre d'ancres : parcours, titres de la réponse, puis prototype
  const fs = flowStrings[lang];
  const sections: SectionLink[] = intent.anchors
    ? [
        ...(intent.flow && !flowInText ? [{ id: `${message.id}-flow`, label: intent.flow === 'covenant' ? fs.navFlow : fs.navUxFlow }] : []),
        ...[...full.matchAll(/^###\s+(.+)$/gm)].map((m, i) => ({ id: `${message.id}-s${i}`, label: m[1].replace(/[*_`=]/g, '') })),
        ...(intent.attachment === 'covenant' || intent.attachment === 'grdf' || intent.attachment === 'vitalize' ? [{ id: `${message.id}-proto`, label: fs.navProto }] : []),
      ]
    : [];

  return (
    <div className="assistant-row rise flex gap-3 sm:gap-4">
      <div className="mt-0.5 hidden sm:block">
        <Avatar size={40} ai />
      </div>
      <div className="min-w-0 flex-1">
        <div className="eyebrow mb-2.5 flex items-center gap-2.5">
          <span className="font-semibold text-ink">{t.assistantName}</span>
          <span className="h-px w-5 bg-rule" aria-hidden />
          <span className="text-muted">{t.models[message.model].name}</span>
        </div>

        {sections.length > 0 && !thinking && <SectionNav links={sections} label={fs.navLabel} />}

        {!flowInText && !thinking && flowBoard}

        {thinking ? (
          <div className="flex h-7 items-center gap-1.5" role="status">
            <span className="sr-only">{t.thinking}</span>
            {[0, 1, 2].map((d) => (
              <span key={d} className="thinking-dot" style={{ animationDelay: `${d * 0.16}s` }} aria-hidden />
            ))}
          </div>
        ) : (
          <div>
            <Markdown
              text={visible}
              anchorPrefix={intent.anchors ? message.id : undefined}
              embeds={{
                flow: flowBoard,
                'grdf-compare': lazyBlock(<GrdfCompare lang={lang} />),
                'grdf-persona': lazyBlock(<GrdfGallery lang={lang} set="persona" />),
                'grdf-map': lazyBlock(<GrdfGallery lang={lang} set="map" />),
                'grdf-moodboard': lazyBlock(<GrdfGallery lang={lang} set="moodboard" />),
                'grdf-screens': lazyBlock(<GrdfGallery lang={lang} set="screens" />),
                'rebrand-logo': lazyBlock(<RebrandShot lang={lang} shot="logo" />),
                'rebrand-hero': lazyBlock(<RebrandShot lang={lang} shot="hero" />),
                'rebrand-screens': lazyBlock(<RebrandScreens lang={lang} />),
                'vitaliz-decision-1': lazyBlock(<VitalizDecision lang={lang} n={0} />),
                'vitaliz-decision-2': lazyBlock(<VitalizDecision lang={lang} n={1} />),
                'vitaliz-decision-3': lazyBlock(<VitalizDecision lang={lang} n={2} />),
                'vitalize-persona': lazyBlock(<VitalizeShot lang={lang} shot="persona" />),
                'vitalize-map': lazyBlock(<VitalizeShot lang={lang} shot="map" />),
                'vitalize-brand': lazyBlock(<VitalizeShot lang={lang} shot="brand" />),
                'vitalize-shop': lazyBlock(<VitalizeShot lang={lang} shot="shop" />),
                'bloombar-hero': lazyBlock(<BloomShot lang={lang} shot="hero" />),
                'bloombar-box': lazyBlock(<BloomShot lang={lang} shot="box" />),
                'bloombar-screens': lazyBlock(<BloomScreens lang={lang} />),
                'repo-map': lazyBlock(<RepoMap lang={lang} />),
                'bnp-figures': lazyBlock(<FigureTiles lang={lang} />),
                'ds-principles': lazyBlock(<PrincipleCards lang={lang} />),
                'team-roles': lazyBlock(<RoleCards lang={lang} />),
                relay: lazyBlock(<RelaySteps lang={lang} />),
                'skill-test': lazyBlock(<SkillTest lang={lang} />),
                'skill-lessons': lazyBlock(<SkillLessons lang={lang} />),
              }}
            />
            {streaming && <span className="caret" aria-hidden />}
          </div>
        )}

        {message.stoppedAt !== undefined && (
          <p className="tag mt-3 border border-rule text-ink">
            <Square size={10} className="fill-current" aria-hidden /> {t.stopped}
          </p>
        )}

        {complete && intent.attachment === 'skill' && message.model !== 'express' && (
          <Suspense fallback={null}>
            <SkillPreview t={t} />
          </Suspense>
        )}

        {complete && (intent.attachment === 'skill' || intent.attachment === 'ds') && (
          <div className="rise mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 rounded-3xl border border-line bg-elevated p-5">
            <div className="min-w-0 flex-1 basis-64">
              <p className="text-sm font-semibold text-ink">{dsStrings[lang].openTitle}</p>
              <p className="mt-1 text-[13px] font-light leading-relaxed text-muted">{dsStrings[lang].openText}</p>
            </div>
            <button onClick={onOpenDesignSystem} className="btn-primary">
              {dsStrings[lang].open} <LayoutGrid size={14} aria-hidden />
            </button>
          </div>
        )}

        {/* Le prototype est monté avec la réponse ; son iframe ne charge qu’à l’approche de l’écran */}
        {!thinking && intent.attachment === 'grdf' && lazyBlock(<GrdfPrototype id={`${message.id}-proto`} lang={lang} />)}
        {!thinking && intent.attachment === 'vitalize' && lazyBlock(<VitalizePrototype id={`${message.id}-proto`} lang={lang} />)}

        {complete && intent.attachment === 'covenant' && (
          <div
            id={`${message.id}-proto`}
            className="rise mt-6 flex scroll-mt-16 flex-wrap items-center gap-x-5 gap-y-3 rounded-3xl border border-line bg-elevated p-5"
          >
            <div className="min-w-0 flex-1 basis-64">
              <p className="text-sm font-semibold text-ink">{flowStrings[lang].ctaTitle}</p>
              <p className="mt-1 text-[13px] font-light leading-relaxed text-muted">{flowStrings[lang].ctaText}</p>
            </div>
            <button onClick={() => onOpenPrototype('covenant')} className="btn-primary">
              {flowStrings[lang].open} <Play size={14} className="fill-current" aria-hidden />
            </button>
          </div>
        )}

        {complete && intent.actions && (
          <div className="rise mt-5 flex flex-wrap gap-3">
            {[...intent.actions]
              .sort((x, y) => Number(y === mainAction) - Number(x === mainAction))
              .map((a) => {
                const Icon = a === 'cv' ? FileText : a === 'booking' ? CalendarDays : Mail;
                return (
                  <button key={a} onClick={() => onAction(a)} className={a === mainAction ? 'btn-primary' : 'btn-secondary'}>
                    {a === 'cv' ? t.actionCV : a === 'booking' ? t.actionBooking : t.actionEmail} <Icon size={16} aria-hidden />
                  </button>
                );
              })}
          </div>
        )}

        {complete && message.suggest && message.suggest.length > 0 && (
          <div className="rise mt-6">
            <p className="eyebrow mb-3 text-muted">{t.didYouMean}</p>
            <div className="flex flex-wrap gap-2">
              {message.suggest.map((id) => {
                const f = getIntent(id);
                return (
                  <button
                    key={id}
                    onClick={() => onFollowUp(id)}
                    className="t-all group inline-flex items-center gap-1.5 rounded-full border border-line bg-elevated px-3.5 py-1.5 text-left text-sm text-ink hover:border-rule hover:bg-surface-2"
                  >
                    {(f.chip ?? f.question)[aLang]}
                    <ArrowUpRight size={14} className="shrink-0 text-vermillion" aria-hidden />
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {complete && isLast && intent.followUps && (
          <div className="rise mt-6">
            <p className="eyebrow mb-3 flex items-center gap-3 text-muted">
              <span>{t.followUps}</span>
              <span className="h-px flex-1 bg-line" aria-hidden />
            </p>
            <div className="flex flex-wrap gap-2">
              {intent.followUps.filter((id) => !(message.suggest ?? []).includes(id)).map((id) => {
                const f = getIntent(id);
                return (
                  <button
                    key={id}
                    onClick={() => onFollowUp(id)}
                    className="t-all group inline-flex items-center gap-1.5 rounded-full border border-line bg-elevated px-3.5 py-1.5 text-left text-sm text-ink hover:border-rule hover:bg-surface-2"
                  >
                    {(f.chip ?? f.question)[aLang]}
                    <ArrowUpRight size={14} className="shrink-0 text-vermillion" aria-hidden />
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/** Un message ne se redessine que si ses propres données changent (pas à chaque mot d'un autre). */
export default memo(ChatMessage);
