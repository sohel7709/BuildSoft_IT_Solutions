import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import App from './App';
import { META, metaFor } from './data/seo';
import { COMPANY_INFO, FAQS } from './data/content';

export { COMPANY_INFO, FAQS, metaFor };
export const paths = Object.keys(META);
export const render = (url: string) => renderToString(<StaticRouter location={url}><App /></StaticRouter>);
