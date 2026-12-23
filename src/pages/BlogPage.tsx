import React from 'react';
import { Link } from 'react-router-dom';
import { Closing, PageHead } from '../components/Blocks';
import { BLOG_POSTS } from '../data/blog';

export default function BlogPage() {
  return (
    <>
      <PageHead title="Articles">Plain advice on software for businesses in India.</PageHead>
      <div className="wrap">
        <div className="posts panel">
          {BLOG_POSTS.map((p, i) => (
            <Link to={`/blog/${p.id}`} key={p.id} data-r style={{ '--i': i } as React.CSSProperties}>
              <h2>{p.title}</h2>
              <div><p>{p.excerpt}</p><p className="soft meta" style={{ marginTop: '0.75rem' }}>{p.author}, {p.date}</p></div>
            </Link>
          ))}
        </div>
      </div>
      <Closing />
    </>
  );
}
