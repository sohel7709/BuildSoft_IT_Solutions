import React, { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PageHead } from '../components/Blocks';
import { COMPANY_INFO as C, SERVICES, telLink, waLink } from '../data/content';
import { estimate, isProjectType, MAX_PAGES, PROJECT_TYPES, rupees } from '../data/pricing';
import { SAMPLES } from '../data/samples';

type Field = 'name' | 'phone' | 'email' | 'message';
type Values = Record<Field, string>;

const EMPTY: Values = { name: '', phone: '', email: '', message: '' };
const DRAFT = 'contact-draft';

const RULES: Record<Field, (v: string) => string> = {
  name: (v) => (v.trim() ? '' : 'Tell us your name so we know who to ask for.'),
  phone: (v) => (/^\+?\d{10,15}$/.test(v.replace(/[\s()-]/g, '')) ? '' : 'Enter a phone number with at least 10 digits, like 98765 43210.'),
  email: (v) => (!v.trim() || /^\S+@\S+\.\S+$/.test(v.trim()) ? '' : 'Enter an email like name@company.com, or leave this empty.'),
  message: (v) => (v.trim() ? '' : 'Write a line or two about what you need.')
};

/** What the visitor was looking at before they came here, in words. */
const contextFrom = (q: URLSearchParams) => {
  const type = q.get('type');
  const pages = Math.min(MAX_PAGES, Math.max(1, parseInt(q.get('pages') || '', 10) || 0));
  if (isProjectType(type)) return `Estimate: ${PROJECT_TYPES[type].label}, ${pages} ${pages === 1 ? 'page' : 'pages'}, ${rupees(estimate(type, pages))}`;
  const sample = SAMPLES.find((s) => s.id === q.get('sample'));
  const business = (q.get('business') || '').slice(0, 44);
  if (sample) return `A website like the ${sample.trade.toLowerCase()} sample${business ? ` for ${business}` : ''}`;
  const service = SERVICES.find((s) => s.id === q.get('service'));
  return service ? `About: ${service.title}` : '';
};

export default function ContactPage() {
  const [query] = useSearchParams();
  const [about, setAbout] = useState('');
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Partial<Values>>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle');
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLHeadingElement>(null);

  useEffect(() => setAbout(contextFrom(query)), [query]);
  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(DRAFT) || 'null');
      if (saved) setValues({ ...EMPTY, ...saved });
    } catch { /* no draft to restore */ }
  }, []);
  useEffect(() => { if (status === 'sent') done.current?.focus(); }, [status]);

  const change = (k: Field, v: string) => {
    const next = { ...values, [k]: v };
    setValues(next);
    setErrors((e) => ({ ...e, [k]: '' }));
    try { sessionStorage.setItem(DRAFT, JSON.stringify(next)); } catch { /* storage is off */ }
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;
    const found: Partial<Values> = {};
    (Object.keys(RULES) as Field[]).forEach((k) => { found[k] = RULES[k](values[k]); });
    setErrors(found);
    const firstBad = (Object.keys(RULES) as Field[]).find((k) => found[k]);
    if (firstBad) {
      form.current?.querySelector<HTMLElement>(`#${firstBad}`)?.focus();
      return;
    }
    const trap = new FormData(form.current!).get('_honey');
    if (trap) return setStatus('sent');

    setStatus('sending');
    const body = new FormData();
    body.append('access_key', 'cc683032-0f75-42d3-bb91-5caf2be6a727');
    body.append('subject', `New enquiry from ${values.name.trim()}`);
    body.append('Name', values.name.trim());
    body.append('Phone', values.phone.trim());
    if (values.email.trim()) body.append('Email', values.email.trim());
    if (about) body.append('Interested in', about);
    body.append('Message', values.message.trim());
    try {
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body });
      const data = await res.json();
      if (!data.success) throw new Error(data.message);
      try { sessionStorage.removeItem(DRAFT); } catch { /* storage is off */ }
      setValues(EMPTY);
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
  };

  const field = (k: Field) => ({
    id: k,
    name: k,
    value: values[k],
    'aria-invalid': !!errors[k] || undefined,
    'aria-describedby': errors[k] ? `${k}-err` : undefined,
    onBlur: () => setErrors((e) => ({ ...e, [k]: values[k] ? RULES[k](values[k]) : '' })),
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => change(k, e.target.value)
  });
  const err = (k: Field) => errors[k] && <p className="err" id={`${k}-err`} role="alert">{errors[k]}</p>;
  const asWhatsApp = waLink([`Hi BuildSoft, this is ${values.name.trim()}.`, about, values.message.trim()].filter(Boolean).join('\n'));

  return (
    <>
      <PageHead title="Tell us what you need">
        A rough idea is enough. We call you back, talk it through for free and send a written estimate.
      </PageHead>
      <div className="wrap two" style={{ paddingBottom: 'var(--s9)', gridTemplateColumns: undefined }}>
        <dl className="ways">
          <div><dt>WhatsApp</dt><dd><a href={waLink()} target="_blank" rel="noopener noreferrer">Start a chat</a></dd></div>
          <div><dt>Phone</dt><dd><a href={telLink(C.phone1)}>{C.phone1}</a><br /><a href={telLink(C.phone2)}>{C.phone2}</a></dd></div>
          <div><dt>Email</dt><dd><a href={`mailto:${C.email}`}>{C.email}</a></dd></div>
          <div>
            <dt>Office</dt>
            <dd>{C.address}, {C.city}<br />
              <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${C.address}, ${C.city}`)}`} target="_blank" rel="noopener noreferrer">Open in Google Maps</a>
            </dd>
          </div>
        </dl>

        {status === 'sent' ? (
          <div className="f" role="status">
            <h2 ref={done} tabIndex={-1} style={{ outline: 'none' }}>We’ve got your message</h2>
            <p className="lead">We’ll contact you within 24 hours. If it’s urgent, call <a href={telLink(C.phone1)}>{C.phone1}</a>.</p>
            <p><button className="btn line" type="button" onClick={() => setStatus('idle')}>Write another message</button></p>
          </div>
        ) : (
          <form className="f" ref={form} onSubmit={submit} noValidate>
            {about && (
              <div className="note">
                <p>{about}</p>
                <button type="button" onClick={() => setAbout('')} aria-label="Remove this from the message">Remove</button>
              </div>
            )}
            <div className="field-row"><label htmlFor="name">Your name</label><input {...field('name')} autoComplete="name" required />{err('name')}</div>
            <div className="field-row"><label htmlFor="phone">Phone or WhatsApp number</label><input {...field('phone')} type="tel" inputMode="tel" autoComplete="tel" required />{err('phone')}</div>
            <div className="field-row"><label htmlFor="email">Email <span className="soft">(optional)</span></label><input {...field('email')} type="email" autoComplete="email" />{err('email')}</div>
            <div className="field-row"><label htmlFor="message">What do you need?</label><textarea {...field('message')} rows={5} required />{err('message')}</div>
            <div className="trap" aria-hidden="true"><label>Leave this empty<input name="_honey" tabIndex={-1} autoComplete="off" /></label></div>
            {status === 'failed' && (
              <p className="err" role="alert">
                Your message didn’t go through. It’s still here, so try again or <a href={asWhatsApp} target="_blank" rel="noopener noreferrer">send it on WhatsApp</a>.
              </p>
            )}
            <div><button className="btn" type="submit" aria-disabled={status === 'sending'}>{status === 'sending' ? 'Sending your message' : 'Send message'}</button></div>
          </form>
        )}
      </div>
    </>
  );
}
