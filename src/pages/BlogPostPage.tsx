import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Closing } from '../components/Blocks';
import { Words } from '../components/Motion';
import { BLOG_POSTS } from '../data/blog';
import NotFoundPage from './NotFoundPage';

export default function BlogPostPage() {
  const { id } = useParams();
  const post = BLOG_POSTS.find((p) => p.id === id);
  if (!post) return <NotFoundPage />;
  return (
    <>
      <article className="wrap page-head" style={{ paddingBottom: 'var(--s9)' }}>
        <Link className="back" to="/blog">All articles</Link>
        <h1 style={{ maxWidth: '16em' }}><Words>{post.title}</Words></h1>
        <p className="soft" style={{ margin: 'var(--s4) 0 var(--s7)' }}>{post.author}, {post.date}</p>
        <div className="prose">{post.content.split('\n\n').map((p) => <p key={p.slice(0, 40)}>{p}</p>)}</div>
      </article>
      <Closing />
    </>
  );
}
