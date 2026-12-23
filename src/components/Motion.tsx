import React, { useEffect, useRef, useState } from 'react';

/** True when the visitor's device allows animation. Set on <html> before the first paint, see index.html. */
export const moving = () => typeof document !== 'undefined' && document.documentElement.classList.contains('anim');

/** A heading whose words come into focus one after another. */
export function Words({ children }: { children: string }) {
  return (
    <>
      {children.split(' ').map((w, i) => (
        <React.Fragment key={i}>
          {i > 0 && ' '}
          <span className="word" style={{ '--i': i } as React.CSSProperties}>
            {w}
          </span>
        </React.Fragment>
      ))}
    </>
  );
}

/** Calls back once, the first time the element is properly on screen. */
export function useSeen<T extends Element>(onSeen: () => void) {
  const ref = useRef<T>(null);
  const call = useRef(onSeen);
  call.current = onSeen;
  useEffect(() => {
    const el = ref.current;
    if (!el || !moving()) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        call.current();
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

const COUNT_MS = 1400;

/** Counts up to a figure like "50,000+" when it scrolls into view. Screen readers get the final figure. */
export function Count({ children }: { children: string }) {
  const [text, setText] = useState(children);
  const raf = useRef(0);
  const target = Number(children.replace(/\D/g, ''));
  const ref = useSeen<HTMLSpanElement>(() => {
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / COUNT_MS);
      const n = Math.round(target * (1 - (1 - t) ** 4));
      setText(children.replace(/[\d,]+/, n.toLocaleString('en-IN')));
      if (t < 1) raf.current = requestAnimationFrame(tick);
      else setText(children);
    };
    raf.current = requestAnimationFrame(tick);
  });
  useEffect(() => () => cancelAnimationFrame(raf.current), []);
  return (
    <span ref={ref}>
      <span aria-hidden="true">{text}</span>
      <span className="sr">{children}</span>
    </span>
  );
}

/** Marks every [data-r] element with data-in as it scrolls into view. The styles decide what each one does. */
export function useReveals(page: string) {
  useEffect(() => {
    document.documentElement.classList.add('ready');
    if (!moving()) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting && e.boundingClientRect.top > 0) return;
          e.target.setAttribute('data-in', '');
          io.unobserve(e.target);
        }),
      { rootMargin: '0px 0px -12% 0px' }
    );
    document.querySelectorAll('[data-r]:not([data-in])').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [page]);
}
