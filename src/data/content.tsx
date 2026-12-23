export const COMPANY_INFO = {
  name: 'BuildSoft IT Solutions',
  address: 'B-5 Shivyatan Complex, Somalwada Square',
  city: 'Nagpur, 440025',
  phone1: '+91 7420962807',
  phone2: '+91 9730708652',
  email: 'contact@buildsoftit.com',
  waNumber: '919730708652',
  url: 'https://buildsoftit.com'
};

export const waLink = (text = 'Hi BuildSoft, I would like to discuss a project.') =>
  `https://wa.me/${COMPANY_INFO.waNumber}?text=${encodeURIComponent(text)}`;

export const telLink = (phone: string) => `tel:${phone.replace(/\s/g, '')}`;

export type ServiceIconKey = 'Globe' | 'Smartphone' | 'Code' | 'PenTool' | 'Server' | 'Shield';

export type Service = {
  id: string;
  iconKey: ServiceIconKey;
  title: string;
  shortDesc: string;
  fullDesc: string;
  /** Which estimator option this maps to, when we can show a starting price */
  estimate?: 'static' | 'ecommerce' | 'webapp';
};

export const SERVICES: Service[] = [
  {
    id: 'web-dev',
    iconKey: 'Globe',
    title: 'Websites and online shops',
    shortDesc: 'Fast sites that work well on a phone, with UPI and card payments when you sell online.',
    fullDesc:
      'From a five-page site for your business to a full online shop. We connect Razorpay, PhonePe or Paytm so customers can pay by UPI, and we build for people on their phones first, because that is how most of them will find you.',
    estimate: 'static'
  },
  {
    id: 'app-dev',
    iconKey: 'Smartphone',
    title: 'Mobile apps',
    shortDesc: 'One app for Android and iPhone, built with Flutter or React Native.',
    fullDesc:
      'We usually build once with Flutter or React Native and release on both Android and iPhone, which costs less than two separate apps. Location, camera and push notifications all work the way your customers expect.'
  },
  {
    id: 'custom-software',
    iconKey: 'Code',
    title: 'Billing, ERP and CRM software',
    shortDesc: 'GST-ready billing, stock and customer records, shaped around how you already work.',
    fullDesc:
      'When ready-made software does not fit, we build your own: GST-ready billing, inventory, customer records and the reports you ask for every week. It follows your process, so your team does not have to learn someone else\u2019s.',
    estimate: 'webapp'
  },
  {
    id: 'ui-ux',
    iconKey: 'PenTool',
    title: 'Design',
    shortDesc: 'Screens you can click through and correct before anyone writes code.',
    fullDesc:
      'We sketch the screens, turn them into a prototype you can tap through, and change it with you until it feels right. Changing a drawing is cheap. Changing finished software is not.'
  },
  {
    id: 'cloud-services',
    iconKey: 'Server',
    title: 'Cloud and hosting',
    shortDesc: 'Moving to AWS, Azure or Google Cloud, and keeping the monthly bill under control.',
    fullDesc:
      'We move your software to AWS, Azure or Google Cloud, set it up to cope with a festival rush, and watch the monthly bill so you pay for what you use.'
  },
  {
    id: 'cybersecurity',
    iconKey: 'Shield',
    title: 'Security checks',
    shortDesc: 'We test your software for weak spots before someone else finds them.',
    fullDesc:
      'We test your website or app the way an attacker would, then give you a list of what we found, how serious each problem is and how to fix it.'
  }
];

export const PORTFOLIO = [
  {
    id: 'swadeshi-emart',
    figure: '60%',
    figureText: 'less time to load a page, and no downtime through the Diwali sale',
    title: 'Swadeshi E-Mart',
    category: 'E-Commerce',
    desc: 'A fully custom e-commerce platform built for a prominent retail chain, handling over 10,000 daily transactions.',
    problem:
      'The client was using a legacy platform that crashed during festive sales and offered a poor mobile experience, resulting in high cart abandonment rates.',
    solution:
      'We engineered a headless e-commerce solution using React and Node.js. We implemented AWS auto-scaling and seamless Razorpay UPI integration.',
    tech: ['React.js', 'Node.js', 'MongoDB', 'AWS', 'Razorpay'],
    results:
      'Achieved zero downtime during Diwali sales, reduced page load time by 60%, and increased mobile conversions by 45% within the first quarter.'
  },
  {
    id: 'aarogya-connect',
    figure: '50,000+',
    figureText: 'rural patients connected to specialist doctors by video',
    title: 'Aarogya Connect',
    category: 'HealthTech',
    desc: 'A telemedicine app connecting rural patients with urban doctors, featuring secure video consultations and digital prescriptions.',
    problem:
      'Patients in remote areas lacked access to specialist doctors. Existing solutions consumed too much bandwidth for rural 3G/4G networks.',
    solution:
      'Developed a Flutter-based mobile application with an optimized WebRTC video streaming module that adjusts quality dynamically based on network strength.',
    tech: ['Flutter', 'Firebase', 'WebRTC', 'Express.js'],
    results:
      'Successfully connected over 50,000 rural patients to specialists. The app maintains stable video calls even on fluctuating network connections.'
  },
  {
    id: 'logitrack-pro',
    figure: '15%',
    figureText: 'faster deliveries across 200+ trucks, and about ₹2.5 lakh less spent on fuel each month',
    title: 'LogiTrack Solutions',
    category: 'Logistics',
    desc: 'A GPS-enabled fleet tracking and route optimization software reducing fuel costs significantly.',
    problem:
      'The logistics company had no real-time visibility into their fleet of 200+ trucks, leading to route inefficiencies and high fuel expenditures.',
    solution:
      "Built a robust IoT dashboard that integrates with GPS hardware on the trucks. Implemented a custom algorithm using Google Maps API to suggest optimal routes.",
    tech: ['Vue.js', 'Python', 'PostgreSQL', 'Google Maps API', 'IoT'],
    results:
      'Reduced average delivery times by 15% and cut monthly fuel costs by an estimated ₹2.5 Lakhs through optimized routing.'
  }
];

export const TESTIMONIALS = [
  {
    name: 'Rajesh Kulkarni',
    role: 'Founder, Swadeshi Retail',
    text: 'BuildSoft delivered our e-commerce app exactly on schedule. Their understanding of UPI integrations and Indian consumer behavior is top-notch. Highly recommended for any serious business.',
    rating: 5
  },
  {
    name: 'Dr. Anjali Deshmukh',
    role: 'Director, Aarogya Clinics',
    text: 'We were worried about hidden costs, but BuildSoft was 100% transparent. Their post-launch support is incredible. They are not just an agency, they are our technology partners.',
    rating: 5
  },
  {
    name: 'Vikram Singh',
    role: 'CEO, LogiTrack India',
    text: 'The custom ERP they built saved us lakhs in operational inefficiencies. The team in Nagpur is highly responsive, technically sound, and very professional.',
    rating: 5
  }
];

export const PROJECTS_DELIVERED = '150+';

export const FAQS = [
  {
    question: 'Do you look after the software once it is live?',
    answer:
      'Yes. You get 3 to 6 months of free technical support after delivery, bug fixes included. After that you can take a yearly maintenance contract if you want one.'
  },
  {
    question: 'Will I own the source code?',
    answer:
      'Yes. Once the final payment is cleared, the source code and all rights to it are yours. You can take it to any other developer.'
  },
  {
    question: 'Can the price change halfway through?',
    answer:
      'Not for the work we agreed. Before we start you get a written scope with the exact cost. If you ask for something new later, we quote it separately and you decide.'
  },
  {
    question: 'Can my customers pay with UPI?',
    answer:
      'Yes. We connect Razorpay, PhonePe, Paytm and other Indian payment gateways, including payments that open the customer\u2019s UPI app directly.'
  }
];
