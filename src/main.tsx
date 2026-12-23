import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter, MemoryRouter } from 'react-router-dom';
import './styles/fonts.css';
import './styles/tokens.css';
import './styles/site.css';
import './styles/motion.css';
import './styles/film.css';
import App from './App';

const root = document.getElementById('root')!;

// The preview build runs inside a frame that has no real addresses of its own.
if (import.meta.env.VITE_PREVIEW) {
  createRoot(root).render(<MemoryRouter><App /></MemoryRouter>);
} else {
  const app = <BrowserRouter><App /></BrowserRouter>;
  if (root.firstElementChild) hydrateRoot(root, app);
  else createRoot(root).render(app);
}
