import React from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { FAQS, PORTFOLIO, TESTIMONIALS, waLink } from '../data/content';

export function PageHead({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="page-head mid">
      <div className="wrap">
        <h1>{title}</h1>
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
          <h2>{title}</h2>
          <p className="lead" style={{ marginTop: '1.25rem' }}>{text}</p>
        </div>
        <div className="row">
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
        <Link key={p.id} to={`/portfolio/${p.id}`} className={`result ${'abc'[i]}`}>
          <div className={i === 0 ? 'split' : undefined}>
            <p>
              <strong className="fig">{p.figure}</strong>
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

export function Reviews() {
  return (
    <div className="quotes">
      {TESTIMONIALS.map((t) => (
        <figure key={t.name}>
          <blockquote>“{t.text}”</blockquote>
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
      {FAQS.map((f) => (
        <details key={f.question}>
          <summary>{f.question}<Plus aria-hidden="true" /></summary>
          <p>{f.answer}</p>
        </details>
      ))}
    </div>
  );
}
