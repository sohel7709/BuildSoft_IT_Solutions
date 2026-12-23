import React from 'react';
import { Link } from 'react-router-dom';
import Estimator from '../components/Estimator';
import { Closing, Faq, PageHead } from '../components/Blocks';

const MODELS = [
  {
    name: 'Fixed price',
    best: 'You know what you want built',
    pay: 'By milestone, at a price agreed before we start',
    get: 'A written scope, firm delivery dates and no extra charges'
  },
  {
    name: 'Dedicated team',
    best: 'You need developers full time, working as part of your company',
    pay: 'One monthly bill',
    get: 'Daily stand-ups and reports, full control of the code, and a team you can grow'
  },
  {
    name: 'Time and material',
    best: 'Your needs will change as you go, or you want ongoing maintenance',
    pay: 'For the hours worked',
    get: 'Open timesheets and the freedom to change priorities'
  }
];

const ROWS: Array<[keyof (typeof MODELS)[number], string]> = [
  ['best', 'Best when'],
  ['pay', 'You pay'],
  ['get', 'You get']
];

export default function PricingPage() {
  return (
    <>
      <PageHead title="Know the price before you call">Pick what you need and see a starting price. Your final quote comes in writing.</PageHead>
      <div className="wrap">
        <Estimator />
      </div>
      <section className="section">
        <div className="wrap">
          <div className="head mid" data-r>
            <h2>Three ways to pay for a project</h2>
          </div>
          <div className="panel" data-r="tile">
            <table className="models">
              <thead>
                <tr>
                  <td />
                  <>
                    {MODELS.map((m) => (
                      <th key={m.name} scope="col">
                        {m.name}
                      </th>
                    ))}
                  </>
                </tr>
              </thead>
              <tbody>
                {ROWS.map(([k, label]) => (
                  <tr key={k}>
                    <th scope="row">{label}</th>
                    {MODELS.map((m) => (
                      <td key={m.name}>{m[k]}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <ul className="models-phone">
              {MODELS.map((m) => (
                <li key={m.name}>
                  <h3>{m.name}</h3>
                  <dl>
                    {ROWS.map(([k, label]) => (
                      <div key={k}>
                        <dt className="soft meta">{label}</dt>
                        <dd>{m[k]}</dd>
                      </div>
                    ))}
                  </dl>
                </li>
              ))}
            </ul>
          </div>
          <p style={{ marginTop: 'var(--s6)', textAlign: 'center' }}>
            <Link className="btn line" to="/contact">
              Ask which one suits you
            </Link>
          </p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap two">
          <h2>Common questions</h2>
          <Faq />
        </div>
      </section>
      <Closing />
    </>
  );
}
