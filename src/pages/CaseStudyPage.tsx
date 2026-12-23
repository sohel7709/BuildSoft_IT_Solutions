import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Closing } from '../components/Blocks';
import { Count, Words } from '../components/Motion';
import { PORTFOLIO, TESTIMONIALS } from '../data/content';
import NotFoundPage from './NotFoundPage';

export default function CaseStudyPage() {
  const { id } = useParams();
  const i = PORTFOLIO.findIndex((p) => p.id === id);
  if (i < 0) return <NotFoundPage />;
  const p = PORTFOLIO[i];
  const next = PORTFOLIO[(i + 1) % PORTFOLIO.length];
  const quote = TESTIMONIALS[i];

  return (
    <>
      <section className="deep page-head">
        <div className="wrap">
          <Link className="back" to="/portfolio">All work</Link>
          <h1><Words>{p.title}</Words></h1>
          <p className="lead soft">{p.desc}</p>
          <p className="figs" style={{ marginTop: 'var(--s7)' }}>
            <span><strong><Count>{p.figure}</Count></strong>{p.figureText}</span>
          </p>
        </div>
      </section>
      <div className="section">
        <div className="wrap story">
          <div data-r><h2>The problem</h2><p>{p.problem}</p></div>
          <div data-r><h2>What we built</h2><p>{p.solution}</p></div>
          <div data-r><h2>What changed</h2><p>{p.results}</p></div>
          <div data-r><h2>Built with</h2><p>{p.tech.join(', ')}</p></div>
          {quote && (
            <div data-r>
              <h2>{quote.name}<br /><span className="soft" style={{ fontSize: 'var(--t-body)', fontWeight: 400 }}>{quote.role}</span></h2>
              <p>“{quote.text}”</p>
            </div>
          )}
          <p><Link to={`/portfolio/${next.id}`}>Next project: {next.title}</Link></p>
        </div>
      </div>
      <Closing />
    </>
  );
}
