export type Trade = 'electrical' | 'plumbing' | 'roofing' | 'solar';

export type Sample = {
  id: Trade;
  trade: string;
  company: string;
  title: string;
  desc: string;
  /** Band colours, taken from each sample's own palette */
  band: string;
  ink: string;
  paper: string;
};

const LIVE = 'https://sohel7709.github.io/';
/** The preview build carries its own copies, because it may not frame other sites */
const LOCAL: string | undefined = import.meta.env.VITE_SAMPLE_BASE;

export const SAMPLES: Sample[] = [
  {
    id: 'electrical',
    trade: 'Electrician',
    company: 'Quillmoor Electric',
    title: 'Flip a breaker and the room goes dark',
    desc: 'A 3D house with working switches, a calculator that checks whether the main panel can take a car charger, and a bookings page for the electrician.',
    band: '#ecd9ea',
    ink: '#2f2148',
    paper: '#ffffff'
  },
  {
    id: 'plumbing',
    trade: 'Plumber',
    company: 'Tallowmere Plumbing',
    title: 'Turn on a tap and follow the water',
    desc: 'The house is cut open so you can see every pipe. A drip calculator shows what one leaking tap wastes in a year.',
    band: '#d5e6da',
    ink: '#12382a',
    paper: '#ffffff'
  },
  {
    id: 'roofing',
    trade: 'Roofer',
    company: 'Corvane Roofing',
    title: 'See the roof in sun, rain and snow',
    desc: 'Scroll and the roof comes apart layer by layer, so customers see what they pay for. A slider works out the size of their own roof.',
    band: '#dfe2e1',
    ink: '#253036',
    paper: '#ffffff'
  },
  {
    id: 'solar',
    trade: 'Solar company',
    company: 'Heliora Solar',
    title: 'Drag the sun and watch the power change',
    desc: 'The house makes more or less power as the sun moves. A customer enters their monthly bill and sees how many panels would cover it.',
    band: '#ffe7a6',
    ink: '#1a2030',
    paper: '#ffffff'
  }
];

const withName = (page: string, name: string, city: string) => {
  const q = new URLSearchParams();
  if (name) q.set('name', name);
  if (city) q.set('city', city);
  const s = q.toString();
  return s ? `${page}?${s}` : page;
};

export const sampleUrl = (id: Trade, name = '', city = '') => withName(`${LIVE}${id}-demo/`, name, city);

export const frameUrl = (id: Trade, name = '', city = '') =>
  LOCAL ? withName(`${LOCAL}${id}-demo/index.html`, name, city) : sampleUrl(id, name, city);
