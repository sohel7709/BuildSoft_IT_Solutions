import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { moving } from './Motion';
import wide from '../film/laptop.mp4';
import tall from '../film/phone.mp4';
import wide2 from '../film/laptop-plumbing.webp';
import wide3 from '../film/laptop-roofing.webp';
import wide4 from '../film/laptop-solar.webp';
import tall2 from '../film/phone-plumbing.webp';
import tall3 from '../film/phone-roofing.webp';
import tall4 from '../film/phone-solar.webp';

/** Seconds of each film spent opening. The rest moves towards the screen and follows the scroll. */
const OPEN = { wide: 35 / 24, tall: 31 / 24 };
const SCREENS = { wide: [wide2, wide3, wide4], tall: [tall2, tall3, tall4] };
const HOLD_MS = 3200;
const TALL = '(max-aspect-ratio: 4/5)';

/**
 * The first screen: a laptop (a phone, on phones) opens by itself, shows our samples in turn,
 * and moves in until its screen fills the page as the visitor scrolls.
 */
export default function Film({ children }: { children: React.ReactNode }) {
  const section = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [shape, setShape] = useState<'wide' | 'tall' | null>(null);
  const [state, setState] = useState<'waiting' | 'playing' | 'open' | 'failed'>('waiting');
  const [paused, setPaused] = useState(false);
  const [away, setAway] = useState(false);
  const [screen, setScreen] = useState(0);
  // If the film fails after the visitor has scrolled, the section keeps its height so the page does not jump
  const [keep, setKeep] = useState(false);
  const fail = () => {
    setKeep(window.scrollY > 0);
    setState('failed');
  };

  useEffect(() => {
    if (!moving() || document.documentElement.classList.contains('still')) return;
    const mq = window.matchMedia(TALL);
    const pick = () => setShape(mq.matches ? 'tall' : 'wide');
    pick();
    mq.addEventListener('change', pick);
    return () => mq.removeEventListener('change', pick);
  }, []);

  // Fetch the whole film first, so following the scroll never waits for the network
  useEffect(() => {
    if (!shape) return;
    const stop = new AbortController();
    let blob = '';
    let late = 0;
    setState('waiting');
    fetch(shape === 'tall' ? tall : wide, { signal: stop.signal })
      .then((r) => (r.ok ? r.blob() : Promise.reject(new Error(String(r.status)))))
      .then((b) => {
        blob = URL.createObjectURL(b);
        const v = video.current;
        if (!v) return;
        // Safari loads nothing until told to, and only plays by itself when muted
        v.muted = true;
        v.src = blob;
        v.load();
        late = window.setTimeout(() => v.readyState < 2 && fail(), 5000);
      })
      .catch(() => {
        if (!stop.signal.aborted) fail();
      });
    return () => {
      stop.abort();
      clearTimeout(late);
      if (blob) URL.revokeObjectURL(blob);
    };
  }, [shape]);

  useEffect(() => {
    const el = section.current;
    const v = video.current;
    if (!shape || !el || !v) return;
    const open = OPEN[shape];
    let raf = 0;
    let at = 0;
    let started = false;
    let opened = false;
    let byHand = false;

    const start = () => {
      started = true;
      setState('playing');
      v.play().catch(() => { byHand = true; });
    };
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const box = el.getBoundingClientRect();
      const pin = el.firstElementChild as HTMLElement;
      const p = Math.min(1, Math.max(0, (pin.getBoundingClientRect().top - box.top) / Math.max(1, box.height - pin.offsetHeight)));
      el.style.setProperty('--p', p.toFixed(4));
      setAway(p > 0.03);
      if (!started || v.readyState < 2) return;
      if (!opened && !byHand && p < 0.01) {
        at = v.currentTime;
        if (at >= open - 0.02) {
          v.pause();
          if (at > open + 0.1) v.currentTime = at = open;
          opened = true;
          setState('open');
        }
        return;
      }
      if (!v.paused) v.pause();
      const target = p < 0.01 ? open : open + p * (v.duration - 0.05 - open);
      const gap = target - at;
      at += Math.abs(gap) < 0.004 ? gap : byHand && !opened ? Math.min(gap, 1 / 60) : gap * 0.2;
      if (!opened && at >= open - 0.02) { opened = true; setState('open'); }
      if (!v.seeking && Math.abs(v.currentTime - at) > 0.015) v.currentTime = at;
    };
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting) raf = requestAnimationFrame(tick);
    });
    const failed = () => fail();
    v.addEventListener('loadeddata', start, { once: true });
    v.addEventListener('error', failed);
    io.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      v.removeEventListener('loadeddata', start);
      v.removeEventListener('error', failed);
    };
  }, [shape]);

  // At rest, the screen shows each sample in turn
  const resting = state === 'open' && !away;
  useEffect(() => {
    if (!resting) return setScreen(0);
    if (paused) return;
    const t = setInterval(() => setScreen((s) => (s + 1) % 4), HOLD_MS);
    return () => clearInterval(t);
  }, [resting, paused]);

  return (
    <section className="film" ref={section} data-state={state} data-keep={keep || undefined} data-paused={paused || undefined}>
      <div className="film-pin">
        <div className="film-move" aria-hidden="true">
          <video ref={video} muted playsInline preload="auto" tabIndex={-1} />
          {shape && state === 'open' && SCREENS[shape].map((src, i) => <img key={src} src={src} alt="" className={resting && screen === i + 1 ? 'on' : undefined} />)}
        </div>
        <div className="wrap film-text">{children}</div>
        <button className="film-pause icon-btn" type="button" onClick={() => setPaused(!paused)} aria-label={paused ? 'Play the background movement' : 'Pause the background movement'}>
          {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
        </button>
      </div>
    </section>
  );
}
