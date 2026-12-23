import React from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { Count, Words } from './Motion';
import { FAQS, PORTFOLIO, TESTIMONIALS, waLink } from '../data/content';

export function PageHead({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="page-head mid">
      <div className="wrap">
        <h1><Words>{title}</Words></h1>
        {children && <p className="lead">{children}</p>}
      </div>
    </div>
  );
}

export function Closing({ title = 'Tell us what you need', text = 'The first conversation is free, and you get a written estimate after it.' }) {
  return (
    <section className="close">
      <div className="wrap">
        <div>
          <h2 className="focus" data-r><Words>{title}</Words></h2>
          <p className="lead" data-r style={{ marginTop: '1.25rem', '--i': 3 } as React.CSSProperties}>{text}</p>
        </div>
        <div className="row" data-r style={{ '--i': 5 } as React.CSSProperties}>
          <Link className="btn" to="/contact">Describe your project</Link>
          <a className="btn line" href={waLink()} target="_blank" rel="noopener noreferrer">Message on WhatsApp</a>
        </div>
      </div>
    </section>
  );
}

export function Results() {
  return (
    <div className="results">
      {PORTFOLIO.map((p, i) => (
        <Link key={p.id} to={`/portfolio/${p.id}`} className={`result ${'abc'[i]}`} data-r="tile" style={{ '--i': i === 2 ? 1 : 0 } as React.CSSProperties}>
          <div className={i === 0 ? 'split' : undefined}>
            <p>
              <strong className="fig"><Count>{p.figure}</Count></strong>
              <span>{p.figureText}</span>
            </p>
            {i === 0 && <p>{p.problem}</p>}
          </div>
          <div>
            <h3><span>{p.title}</span></h3>
            <p>{p.category}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}

/** Text that lights up word by word as it scrolls past. --p runs from 0 to 1 through the text. */
function Lit({ text }: { text: string }) {
  const words = text.split(' ');
  return (
    <>
      {words.map((w, i) => (
        <React.Fragment key={i}>
          {i > 0 && ' '}
          <span className="q" style={{ '--p': (i / words.length).toFixed(3) } as React.CSSProperties}>{w}</span>
        </React.Fragment>
      ))}
    </>
  );
}

export function Reviews() {
  return (
    <div className="quotes">
      {TESTIMONIALS.map((t, i) => (
        <figure key={t.name} data-r={i ? '' : undefined} style={{ '--i': i } as React.CSSProperties}>
          <blockquote className={i ? undefined : 'lit'}>{i ? `“${t.text}”` : <Lit text={`“${t.text}”`} />}</blockquote>
          <figcaption>
            <strong>{t.name}</strong>
            <span className="soft">{t.role}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export function Faq() {
  return (
    <div className="faq panel">
      {FAQS.map((f, i) => (
        <details key={f.question} data-r style={{ '--i': i } as React.CSSProperties}>
          <summary>{f.question}<Plus aria-hidden="true" /></summary>
          <p>{f.answer}</p>
        </details>
      ))}
    </div>
  );
}
