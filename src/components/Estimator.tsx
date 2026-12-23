import React, { useEffect, useState } from 'react';
import { moving, useSeen } from './Motion';
import { Link } from 'react-router-dom';
import { estimate, MAX_PAGES, PROJECT_TYPES, rupees, type ProjectType } from '../data/pricing';

/** Digits roll to their new value. Screen readers get the plain number instead. */
function Rolling({ value }: { value: string }) {
  const chars = value.split('');
  return (
    <span className="odo" aria-hidden="true">
      {chars.map((c, i) => {
        const key = chars.length - i;
        return /\d/.test(c) ? (
          <span className="odo-col" key={key}>
            <span style={{ transform: `translateY(${Number(c) * -10}%)` }}>
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => <i key={d}>{d}</i>)}
            </span>
          </span>
        ) : (
          <span key={`s${key}`} style={{ lineHeight: '1.1em' }}>{c}</span>
        );
      })}
    </span>
  );
}

export default function Estimator() {
  const [type, setType] = useState<ProjectType>('static');
  const [pages, setPages] = useState(5);
  // The price rolls up from zero the first time the card is seen
  const [zero, setZero] = useState(false);
  const card = useSeen<HTMLDivElement>(() => setZero(false));
  useEffect(() => setZero(moving()), []);
  const t = PROJECT_TYPES[type];
  const total = rupees(estimate(type, pages));
  const unit = type === 'webapp' ? 'screens' : 'pages';

  return (
    <div className="est" ref={card}>
      <form onSubmit={(e) => e.preventDefault()}>
        <fieldset className="chips">
          <legend>What do you need?</legend>
          {(Object.keys(PROJECT_TYPES) as ProjectType[]).map((k) => (
            <label className="chip" key={k}>
              <input type="radio" name="project" checked={type === k} onChange={() => setType(k)} />
              <span>{PROJECT_TYPES[k].label}</span>
            </label>
          ))}
        </fieldset>
        <div>
          <div className="range-top">
            <label htmlFor="pages">How many {unit}?</label>
            <output htmlFor="pages">{pages}</output>
          </div>
          <input
            id="pages" type="range" min={1} max={MAX_PAGES} value={pages} onChange={(e) => setPages(Number(e.target.value))}
            style={{ '--p': `${((pages - 1) / (MAX_PAGES - 1)) * 100}%` } as React.CSSProperties}
          />
          <p className="soft meta">Not sure? A small business site is often around five pages.</p>
        </div>
      </form>
      <div className="total">
        <div>
          <p>Estimated price</p>
          <p className="sum"><Rolling value={zero ? total.replace(/\d/g, '0') : total} /><span className="sr" role="status">{total}</span></p>
        </div>
        <dl>
          <div><dt>Starting cost</dt><dd>{rupees(t.base)}</dd></div>
          <div><dt>{pages} {pages === 1 ? unit.slice(0, -1) : unit} at {rupees(t.perPage)}</dt><dd>{rupees(pages * t.perPage)}</dd></div>
        </dl>
        <Link className="btn" to={`/contact?type=${type}&pages=${pages}`}>Send us this estimate</Link>
        <p className="meta">GST and paid third-party services are extra. You get the exact price in writing before work starts.</p>
      </div>
    </div>
  );
}
