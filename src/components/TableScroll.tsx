import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { useUILang } from '../lib/a11y';

/**
 * Cadre d'un tableau. Quand le tableau est plus large que l'écran, il défile :
 * une mention discrète, au-dessus, l'indique tant que la fin n'est pas atteinte, et le cadre
 * devient atteignable au clavier pour défiler avec les flèches.
 */
export default function TableScroll({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const [overflows, setOverflows] = useState(false);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const update = () => {
      setOverflows(el.scrollWidth > el.clientWidth + 1);
      setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 1);
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    el.addEventListener('scroll', update, { passive: true });
    return () => {
      observer.disconnect();
      el.removeEventListener('scroll', update);
    };
  }, []);

  const en = useUILang() === 'en';
  const label = en ? 'Table, scrolls sideways' : 'Tableau, défile horizontalement';

  return (
    <div className="my-4">
      {overflows && (
        <p
          aria-hidden
          className={`t-all mb-1.5 flex items-center justify-end gap-1 text-[11.5px] font-light text-muted ${atEnd ? 'opacity-0' : ''}`}
        >
          {en ? 'Scroll' : 'Faites défiler'} <ArrowRight size={12} className="text-vermillion" />
        </p>
      )}
      <div
        ref={box}
        className="overflow-x-auto rounded-2xl border border-line bg-elevated"
        {...(overflows ? { tabIndex: 0, role: 'region', 'aria-label': label } : {})}
      >
        {children}
      </div>
    </div>
  );
}
