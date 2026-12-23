import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, MessageCircle, Moon, Sun, X } from 'lucide-react';
import Mark from './Mark';
import { COMPANY_INFO as C, telLink, waLink } from '../data/content';
import { useReveals } from './Motion';
import { metaFor } from '../data/seo';

const NAV = [
  ['/portfolio', 'Work'],
  ['/services', 'Services'],
  ['/pricing', 'Pricing'],
  ['/about', 'About'],
  ['/contact', 'Contact']
];

const toggleTheme = () => {
  const dark = document.documentElement.classList.toggle('dark');
  try {
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  } catch {
    /* private mode: the choice lasts for this visit */
  }
};

function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      button.current?.focus();
    };
    const wide = window.matchMedia('(min-width: 900px)');
    const onWide = () => setOpen(false);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onWide);
    };
  }, [open]);

  return (
    <header className="top">
      <div className="wrap">
        <Link to="/" className="brand" aria-label="BuildSoft home">
          <Mark />
          BuildSoft
        </Link>
        <nav id="nav" aria-label="Main" className={open ? 'open' : ''}>
          <ul>
            {NAV.map(([to, label], i) => (
              <li key={to} style={{ '--i': i } as React.CSSProperties}>
                <NavLink to={to} onClick={() => setOpen(false)}>{label}</NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="tools">
          <button className="icon-btn" type="button" onClick={toggleTheme} aria-label="Switch between light and dark" title="Switch between light and dark">
            <Moon className="when-light" aria-hidden="true" />
            <Sun className="when-dark" aria-hidden="true" />
          </button>
          <a className="btn" href={telLink(C.phone1)}>Call {C.phone1}</a>
          <button ref={button} className="icon-btn menu-btn" type="button" aria-expanded={open} aria-controls="nav" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <Link to="/" className="brand" aria-label="BuildSoft home"><Mark />BuildSoft</Link>
            <p style={{ maxWidth: '22rem', marginTop: '0.75rem' }}>
              Websites, apps and business software for companies across India. ISO 9001:2015 certified and MSME registered.
            </p>
          </div>
          <nav aria-label="Company">
            <h2>Company</h2>
            <ul>
              {NAV.slice(0, 4).map(([to, label]) => <li key={to}><Link to={to}>{label}</Link></li>)}
              <li><Link to="/blog">Articles</Link></li>
            </ul>
          </nav>
          <nav aria-label="Policies">
            <h2>Policies</h2>
            <ul>
              <li><Link to="/terms">Terms</Link></li>
              <li><Link to="/privacy">Privacy</Link></li>
              <li><Link to="/refund">Refunds</Link></li>
            </ul>
          </nav>
          <div>
            <h2>Contact</h2>
            <ul>
              <li><a href={telLink(C.phone1)}>{C.phone1}</a></li>
              <li><a href={telLink(C.phone2)}>{C.phone2}</a></li>
              <li><a href={`mailto:${C.email}`}>{C.email}</a></li>
              <li style={{ paddingTop: '0.5rem' }}>{C.address}, {C.city}</li>
            </ul>
          </div>
        </div>
        <div className="end meta">
          <p>© {Math.max(2027, new Date().getFullYear())} {C.name}</p>
          <p>We accept UPI, NEFT, RTGS and cards</p>
        </div>
      </div>
    </footer>
  );
}

export default function Layout({ children }: { children: React.ReactNode }) {
  const { pathname, hash } = useLocation();
  const first = useRef(true);
  const start = useRef(pathname);
  const moved = useRef(false);
  if (pathname !== start.current) moved.current = true;
  useReveals(pathname);
  const [scrolled, setScrolled] = useState(false);

  // The chat button waits until the visitor has moved past the first screen
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > (document.querySelector<HTMLElement>('.film')?.offsetHeight ?? 0) + window.innerHeight * 1.2);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  useEffect(() => {
    const m = metaFor(pathname);
    document.title = m.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', m.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', C.url + (pathname === '/' ? '/' : pathname.replace(/\/+$/, '')));
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else if (!first.current) window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    if (!first.current) document.getElementById('main')?.focus({ preventScroll: true });
    first.current = false;
  }, [pathname, hash]);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1} style={{ outline: 'none' }}>
        <div key={pathname} className={moved.current ? 'page-in' : undefined}>{children}</div>
      </main>
      <Footer />
      {pathname !== '/contact' && (
        <a className={scrolled ? 'wa' : 'wa away'} href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="Message us on WhatsApp" title="Message us on WhatsApp">
          <MessageCircle aria-hidden="true" />
        </a>
      )}
    </>
  );
}
