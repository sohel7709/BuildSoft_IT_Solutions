import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { frameUrl, SAMPLES, sampleUrl, type Trade } from '../data/samples';
import { Slice } from './Mark';

/** Below this width the sample shows its own phone layout; above it, a scaled-down desktop. */
const PHONE = 600;
const DESKTOP = 1280;

const clean = (s: string) => s.replace(/[^\p{L}\p{N} &'’.,-]/gu, '').trim();

export default function TryIt({ children }: { children: React.ReactNode }) {
  const [trade, setTrade] = useState<Trade>('electrical');
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [shown, setShown] = useState<{ name: string; city: string } | null>(null);
  const [status, setStatus] = useState<'idle' | 'loading' | 'ready' | 'slow'>('idle');
  const [error, setError] = useState(false);
  const [copied, setCopied] = useState(false);
  const [box, setBox] = useState({ w: 0, h: 0 });
  const stage = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const nameInput = useRef<HTMLInputElement>(null);

  const sample = SAMPLES.find((s) => s.id === trade)!;
  const url = sampleUrl(trade, shown?.name, shown?.city);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setBox({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!shown) return;
    setStatus('loading');
    setCopied(false);
    const t = setTimeout(() => setStatus((s) => (s === 'loading' ? 'slow' : s)), 12000);
    return () => clearTimeout(t);
  }, [url, shown]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const n = clean(name);
    if (!n) {
      setError(true);
      nameInput.current?.focus();
      return;
    }
    setShown({ name: n, city: clean(city) });
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    frame.current?.scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' });
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const phone = box.w > 0 && box.w < PHONE;
  const scale = phone ? 1 : box.w / DESKTOP;
  const title = shown?.name || clean(name) || sample.company;
  const contact = `/contact?sample=${trade}${shown ? `&business=${encodeURIComponent(shown.name)}` : ''}`;

  return (
    <section className="hero" style={{ '--amb': sample.band } as React.CSSProperties}>
      <div className="wrap">
        <div className="hero-in">
          {children}
          <form className="try" onSubmit={submit} noValidate>
            <fieldset className="chips">
              <legend className="sr">Your trade</legend>
              {SAMPLES.map((s) => (
                <label className="chip" key={s.id}>
                  <input type="radio" name="trade" value={s.id} checked={trade === s.id} onChange={() => setTrade(s.id)} />
                  <span>{s.trade}</span>
                </label>
              ))}
            </fieldset>
            <div className="try-fields">
              <div>
                <label htmlFor="try-name">Business name</label>
                <input
                  id="try-name"
                  ref={nameInput}
                  value={name}
                  maxLength={44}
                  autoComplete="organization"
                  placeholder="Sharma Electricals"
                  aria-invalid={error || undefined}
                  aria-describedby={error ? 'try-err' : undefined}
                  onChange={(e) => {
                    setName(e.target.value);
                    setError(false);
                  }}
                />
              </div>
              <div>
                <label htmlFor="try-city">City (optional)</label>
                <input id="try-city" value={city} maxLength={30} autoComplete="address-level2" placeholder="Nagpur" onChange={(e) => setCity(e.target.value)} />
              </div>
              <button className="btn" type="submit">
                Show my website
              </button>
            </div>
            {error && (
              <p className="err" id="try-err" role="alert">
                Type your business name first, and we’ll put it on the site.
              </p>
            )}
          </form>
        </div>

        <div className="browser" ref={frame}>
          <div className="browser-bar">
            <strong>{title}</strong>
            <div className="row">
              {shown && (
                <button type="button" onClick={copy}>
                  {copied ? 'Link copied' : 'Copy link'}
                </button>
              )}
              <a href={url} target="_blank" rel="noopener noreferrer">
                Open<span className="long"> full page</span>
              </a>
            </div>
          </div>
          <div className="stage" ref={stage}>
            <picture>
              <source media="(max-width: 599.98px)" srcSet={`${import.meta.env.BASE_URL}samples/${trade}-phone.webp`} />
              <img
                src={`${import.meta.env.BASE_URL}samples/${trade}.webp`}
                width={1600}
                height={1000}
                alt={`Sample ${sample.trade.toLowerCase()} website with a 3D house, made by BuildSoft`}
                fetchPriority="high"
              />
            </picture>
            {shown && box.w > 0 && (
              <iframe
                key={url}
                src={frameUrl(trade, shown.name, shown.city)}
                title={`Sample website for ${shown.name}`}
                className={status === 'ready' ? '' : 'wait'}
                onLoad={() => setStatus('ready')}
                style={{ width: phone ? box.w : DESKTOP, height: box.h / scale, transform: `scale(${scale})` }}
              />
            )}
            {(status === 'loading' || status === 'slow') && (
              <p className="busy" role="status">
                <Slice filled={3} />
                {status === 'slow' ? 'This is taking a while. You can also open the full page above.' : `Putting ${shown?.name} on the site`}
              </p>
            )}
          </div>
        </div>

        <div className="after-try">
          <p>
            {status === 'ready'
              ? 'This one is a sample. Yours would have your own services, prices, photos and phone number.'
              : 'Not in one of these trades? We design each site around the business, so tell us what yours does.'}
          </p>
          <Link className="btn" to={contact}>
            {status === 'ready' ? 'Ask for a site like this' : 'Tell us about your business'}
          </Link>
        </div>
      </div>
    </section>
  );
}
