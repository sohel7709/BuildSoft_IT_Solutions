import React from 'react';
import { Link } from 'react-router-dom';
import { Code, Globe, PenTool, Server, Shield, Smartphone } from 'lucide-react';
import { Closing, PageHead } from '../components/Blocks';
import { SERVICES } from '../data/content';
import { estimate, rupees } from '../data/pricing';

const ICONS = { Globe, Smartphone, Code, PenTool, Server, Shield };

export function ServiceIcon({ name, className }: { name: keyof typeof ICONS; className?: string }) {
  const Icon = ICONS[name];
  return <Icon className={className} aria-hidden="true" strokeWidth={1.6} />;
}

export default function ServicesPage() {
  return (
    <>
      <PageHead title="Software that fits how you already work">
        Most projects need two or three of these. Tell us the problem and we’ll say which ones, and which you can skip.
      </PageHead>
      <div className="wrap">
        <div className="panel">
        {SERVICES.map((s) => (
            <section className="service" id={s.id} key={s.id} data-r>
              <div>
                <ServiceIcon name={s.iconKey} className="icon" />
                <h2>{s.title}</h2>
              </div>
              <div className="body">
                <p className="lead">{s.fullDesc}</p>
                <p className="soft">
                  {s.estimate
                    ? <>From {rupees(estimate(s.estimate, 1))} plus GST. <Link to="/pricing">Work out your price</Link></>
                    : 'We quote this after a free call.'}
                </p>
                <Link className="btn line" to={`/contact?service=${s.id}`}>Ask about {s.title.charAt(0).toLowerCase() + s.title.slice(1).replace('Billing', 'billing')}</Link>
              </div>
            </section>
        ))}
        </div>
      </div>
      <Closing />
    </>
  );
}
