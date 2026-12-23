import React from 'react';
import { Link } from 'react-router-dom';
import Film from '../components/Film';
import TryIt from '../components/TryIt';
import Estimator from '../components/Estimator';
import { Words } from '../components/Motion';
import { Slice } from '../components/Mark';
import { ServiceIcon } from './ServicesPage';
import { Closing, Faq, Results, Reviews } from '../components/Blocks';
import { SERVICES } from '../data/content';
import { estimate, rupees } from '../data/pricing';

export const STEPS = [
  ['We agree the scope', 'You get a written document with what we will build, the dates and the exact price.'],
  ['You watch it being built', 'We show you working software every week, and you pay as each milestone is approved.'],
  ['You own the code', 'After the final payment we hand over the full source code and all rights to it.'],
  ['We stay around', 'Bug fixes and technical support are free for 3 to 6 months after launch.']
];

export function Steps() {
  return (
    <ol className="steps">
      {STEPS.map(([title, text], i) => (
        <li key={title} data-r style={{ '--i': i } as React.CSSProperties}>
          <Slice filled={(i + 1) * 2} />
          <h3>{title}</h3>
          <p>{text}</p>
        </li>
      ))}
    </ol>
  );
}

export default function HomePage() {
  return (
    <>
      <Film>
        <h1><Words>Open your business online</Words></h1>
        <p className="lead">BuildSoft makes websites, apps and billing software for companies across India.</p>
        <div className="row">
          <a className="btn" href="#try">See it with your name</a>
          <Link className="btn line" to="/pricing">Work out the price</Link>
        </div>
      </Film>

      <TryIt>
        <h2 className="focus" data-r><Words>See your business on a website we built</Words></h2>
        <p className="lead" data-r style={{ '--i': 3 } as React.CSSProperties}>
          Pick a sample, type your name, and try the site as your customers would.
        </p>
      </TryIt>

      <section className="section">
        <div className="wrap">
          <div className="head mid" data-r><h2>What we build</h2></div>
          <ul className="services panel">
            {SERVICES.map((s, i) => (
              <li key={s.id} data-r="side" style={{ '--i': i % 3 } as React.CSSProperties}>
                <Link to={`/services#${s.id}`}>
                  <ServiceIcon name={s.iconKey} />
                  <h3>{s.title}</h3>
                  <p className="soft">{s.shortDesc}</p>
                  <p className="price">{s.estimate ? `From ${rupees(estimate(s.estimate, 1))}` : 'Quoted after a call'}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="head mid" data-r>
            <h2>What changed for our clients</h2>
          </div>
          <Results />
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="head mid" data-r>
            <h2>Work out the price now</h2>
            <p className="lead soft">No form to fill in first. Move the slider and see the number.</p>
          </div>
          <div data-r="tile"><Estimator /></div>
        </div>
      </section>

      <section className="section deep">
        <div className="wrap">
          <div className="head mid" data-r><h2>How a project runs</h2></div>
          <Steps />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="sr">What clients say</h2>
          <Reviews />
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap two">
          <h2 data-r>Questions people ask first</h2>
          <Faq />
        </div>
      </section>

      <Closing />
    </>
  );
}
