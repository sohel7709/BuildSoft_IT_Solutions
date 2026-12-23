import { BLOG_POSTS } from './blog';
import { PORTFOLIO } from './content';

export type PageMeta = { title: string; description: string };

export const META: Record<string, PageMeta> = {
  '/': {
    title: 'Websites, apps and business software from Nagpur | BuildSoft',
    description:
      'BuildSoft builds websites, mobile apps and GST-ready billing software for businesses across India. Put your own business name on a sample site and try it.'
  },
  '/services': {
    title: 'Websites, apps, ERP and billing software | BuildSoft',
    description: 'What we build in Nagpur: websites and online shops, mobile apps, ERP and billing software, design, cloud hosting and security checks.'
  },
  '/portfolio': {
    title: 'Our work: client projects and sample sites | BuildSoft',
    description: 'An online shop, a telemedicine app and fleet tracking software we built for clients, plus four sample websites you can try.'
  },
  '/pricing': {
    title: 'Website and software prices in rupees | BuildSoft',
    description: 'Work out what your website, online shop or business software would cost. Business websites start at ₹26,500 before GST.'
  },
  '/about': {
    title: 'A software company in Nagpur | BuildSoft',
    description: 'We are a software team in Somalwada, Nagpur, close to the middle of India. 150+ projects delivered for Indian businesses.'
  },
  '/contact': {
    title: 'Contact BuildSoft in Nagpur',
    description: 'Tell us what you need. Call +91 7420962807, message us on WhatsApp or send the form for a free consultation and a written estimate.'
  },
  '/blog': { title: 'Articles for Indian businesses | BuildSoft', description: 'Plain advice on AI, cloud and software for small and medium businesses in India.' },
  '/terms': { title: 'Terms and conditions | BuildSoft', description: 'Terms of service for BuildSoft IT Solutions.' },
  '/privacy': { title: 'Privacy policy | BuildSoft', description: 'How BuildSoft IT Solutions collects and protects your information.' },
  '/refund': { title: 'Refund and cancellation policy | BuildSoft', description: 'How refunds and cancellations work for BuildSoft projects.' },
  ...Object.fromEntries(PORTFOLIO.map((p) => [`/portfolio/${p.id}`, { title: `${p.title} case study | BuildSoft`, description: p.desc }])),
  ...Object.fromEntries(BLOG_POSTS.map((p) => [`/blog/${p.id}`, { title: `${p.title} | BuildSoft`, description: p.excerpt }]))
};

export const NOT_FOUND_META: PageMeta = { title: 'Page not found | BuildSoft', description: 'This page does not exist.' };

export const metaFor = (path: string) => META[path.replace(/\/+$/, '') || '/'] || NOT_FOUND_META;
