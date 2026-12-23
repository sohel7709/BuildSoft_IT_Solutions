import React from 'react';
import { Link } from 'react-router-dom';
import IndiaMap from '../components/IndiaMap';
import { Closing, PageHead } from '../components/Blocks';
import { Count } from '../components/Motion';
import { Steps } from './HomePage';
import { COMPANY_INFO as C, PROJECTS_DELIVERED } from '../data/content';

export default function AboutPage() {
  return (
    <>
      <PageHead title="A software team you can visit">
        We work from {C.address.replace(/^B-5 /, 'B-5, ')} in Nagpur. We build dependable software for small and medium businesses, at prices they can plan for.
      </PageHead>
      <section className="deep section">
        <div className="wrap two even" style={{ alignItems: 'center' }}>
          <div className="head" data-r style={{ margin: 0 }}>
            <h2>Close to the middle of India</h2>
            <p className="lead">
              Mumbai, Delhi and Bengaluru are all within about a thousand kilometres. We work with companies in every direction.
            </p>
            <p className="soft meta">Straight-line distances from Nagpur.</p>
          </div>
          <IndiaMap />
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="figs">
            <p data-r><strong><Count>{PROJECTS_DELIVERED}</Count></strong>projects delivered</p>
            <p data-r style={{ '--i': 1 } as React.CSSProperties}><strong>ISO 9001</strong>certified for quality management, 2015 standard</p>
            <p data-r style={{ '--i': 2 } as React.CSSProperties}><strong>MSME</strong>registered with the Government of India</p>
          </div>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap two">
          <h2 data-r>What we hold ourselves to</h2>
          <div className="prose" data-r>
            <p>We build for the phones and networks your customers have. Pages stay light so they open on a weak connection, and payments go through UPI without extra steps.</p>
            <p>We work in short rounds and show you the result every week. If something is heading the wrong way, you can say so early.</p>
            <p>The code is yours after the final payment, so you are never tied to us. <Link to="/portfolio">See what we’ve built</Link>.</p>
          </div>
        </div>
      </section>
      <section className="section deep">
        <div className="wrap"><div className="head mid" data-r><h2>How a project runs</h2></div><Steps /></div>
      </section>
      <Closing title="Talk to us in Nagpur" text={`${C.address}, ${C.city}.`} />
    </>
  );
}
