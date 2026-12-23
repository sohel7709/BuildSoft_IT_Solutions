export type Trade = 'electrical' | 'plumbing' | 'roofing' | 'solar';

export type Sample = {
  id: Trade;
  trade: string;
  company: string;
  title: string;
  desc: string;
  /** Tile and hero light, picked to suit each sample */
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
    band: '#d8dcf1',
    ink: '#2f2148',
    paper: '#ffffff'
  },
  {
    id: 'plumbing',
    trade: 'Plumber',
    company: 'Tallowmere Plumbing',
    title: 'Turn on a tap and follow the water',
    desc: 'The house is cut open so you can see every pipe. A drip calculator shows what one leaking tap wastes in a year.',
    band: '#d3e8e4',
    ink: '#0b3a38',
    paper: '#ffffff'
  },
  {
    id: 'roofing',
    trade: 'Roofer',
    company: 'Corvane Roofing',
    title: 'See the roof in sun, rain and snow',
    desc: 'Scroll and the roof comes apart layer by layer, so customers see what they pay for. A slider works out the size of their own roof.',
    band: '#d9e2e8',
    ink: '#253036',
    paper: '#ffffff'
  },
  {
    id: 'solar',
    trade: 'Solar company',
    company: 'Heliora Solar',
    title: 'Drag the sun and watch the power change',
    desc: 'The house makes more or less power as the sun moves. A customer enters their monthly bill and sees how many panels would cover it.',
    band: '#fde9bd',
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
