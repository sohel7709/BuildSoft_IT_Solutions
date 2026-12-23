import React from 'react';
import { Link } from 'react-router-dom';
import { PageHead } from '../components/Blocks';

export default function NotFoundPage() {
  return (
    <>
      <PageHead title="We can’t find that page">The link may be old. These will get you going again.</PageHead>
      <div className="wrap row" style={{ paddingBottom: 'var(--s9)' }}>
        <Link className="btn" to="/">Go to the home page</Link>
        <Link className="btn line" to="/portfolio">See our work</Link>
        <Link className="btn line" to="/contact">Contact us</Link>
      </div>
    </>
  );
}
