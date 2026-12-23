import React from 'react';
import { Link } from 'react-router-dom';
import { Closing, PageHead, Results } from '../components/Blocks';
import { SAMPLES, sampleUrl } from '../data/samples';

export default function PortfolioPage() {
  return (
    <>
      <PageHead title="Work you can check for yourself">
        Three client projects and what changed after them, then four sample websites you can open and play with.
      </PageHead>
      <div className="wrap" style={{ paddingBottom: 'var(--s9)' }}>
        <h2 className="sr">Client projects</h2>
        <Results />
      </div>
      <div className="wrap">
        <div className="head">
          <h2>Sample websites</h2>
          <p className="lead soft">The companies are made up. The sites work, and any of them can carry <Link to="/">your business name</Link>.</p>
        </div>
      </div>
      <div>
        {SAMPLES.map((s) => (
          <section className="sample" key={s.id} style={{ background: s.band, color: s.ink, '--ink': s.ink, '--paper': s.paper } as React.CSSProperties}>
            <div className="wrap">
              <div className="txt">
                <h3 style={{ fontSize: 'clamp(1.7rem, 1.6vw + 1.2rem, 2.6rem)' }}>{s.title}</h3>
                <p>{s.desc}</p>
                <div className="row">
                  <a className="btn" href={sampleUrl(s.id)} target="_blank" rel="noopener noreferrer">Open {s.company}</a>
                  <Link className="btn line" to={`/contact?sample=${s.id}`}>Ask for one like this</Link>
                </div>
              </div>
              <div className="shot">
                <img src={`${import.meta.env.BASE_URL}samples/${s.id}.webp`} width={1600} height={1000} loading="lazy" alt={`Home page of the ${s.company} sample website`} />
              </div>
            </div>
          </section>
        ))}
      </div>
      <Closing />
    </>
  );
}
