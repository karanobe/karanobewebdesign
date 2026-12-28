import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/work/*.webp', { eager: true });
const img = (name: string) => {
  const file = files[`../assets/work/${name}.webp`];
  if (!file) throw new Error(`Missing screenshot: ${name}`);
  return file.default;
};

export interface Project {
  slug: string;
  name: string;
  kind: string;
  place?: string;
  line: string;
  url: string;
  host: string;
  ground: string;
  ink: string;
  desktop: ImageMetadata;
  full: ImageMetadata;
  phone: ImageMetadata;
  /** which stretch of the home page the long screenshot covers, when it is not all of it */
  fullSpan?: string;
  title: string;
  description: string;
  brief: string;
  approach: string[];
  built: { h: string; p: string }[];
  stack: string;
  status?: string;
}

const shots = (key: string) => ({ desktop: img(key), full: img(`${key}-full`), phone: img(`${key}-phone`) });

export const projects: Project[] = [
  {
    slug: 'sprig-and-ivy',
    name: 'Sprig & Ivy',
    kind: 'Wedding and event planner',
    place: 'Orange County, CA',
    line: 'A planner’s site with a page for each package.',
    url: 'https://sprigandivy.com/',
    host: 'sprigandivy.com',
    ground: '#DCCBAE',
    ink: '#2A2014',
    ...shots('sprig-and-ivy'),
    fullSpan: 'the first look to the reviews',
    title: 'Sprig & Ivy: wedding planner website design',
    description: 'How I designed and built the website for Sprig & Ivy, a wedding and event planner in Orange County, CA, with a page for each planning package.',
    brief: 'Sprig & Ivy plans weddings and events. I wanted the packages to be easy to compare.',
    approach: [
      'Couples want to know if their date is free, so that’s the main button. The planner’s story and photos from real weddings come next.',
      'The three packages sit side by side. Click one and you get the full list of what’s included.',
    ],
    built: [
      { h: 'Package pages', p: 'Day-of, partial and full planning.' },
      { h: 'Gallery', p: 'Large wedding photos, with the venue named.' },
      { h: 'FAQ', p: 'What a planner costs, how far ahead to book, and more.' },
    ],
    stack: 'Astro',
  },
  {
    slug: 'tania-oberoi',
    name: 'Tania Oberoi',
    kind: 'Custom bridal designer',
    place: 'California',
    line: 'Brides can browse outfits by color.',
    url: 'https://taniaoberoi.vercel.app/',
    host: 'taniaoberoi.vercel.app',
    ground: '#F3D0D5',
    ink: '#520A2A',
    ...shots('tania'),
    title: 'Tania Oberoi: bridal designer website design',
    description: 'A website design for a custom Indian bridal and party wear designer in California, where brides explore real outfits by color, from rani to ivory.',
    brief: 'Tania Oberoi designed custom Indian bridal wear. The studio isn’t taking orders anymore, so I redesigned the site as a portfolio piece.',
    approach: [
      'A lot of brides start with a color, so the site does too. Pick a swatch and the background and photo change to match.',
    ],
    built: [
      { h: 'Color picker', p: 'Five swatches of real embroidery.' },
      { h: 'Gallery by color', p: 'Eight shades, from rani pink to ivory.' },
      { h: 'Consultation form', p: 'Asks for the occasion, date and colors.' },
    ],
    stack: 'Astro',
    status: 'Portfolio project',
  },
  {
    slug: 'prathaa-design-studio',
    name: 'Prathaa Design Studio',
    kind: 'Indian wedding wear',
    place: 'Corona, CA',
    line: 'Pick a color and the page changes to match.',
    url: 'https://prathaadesignstudio.com/',
    host: 'prathaadesignstudio.com',
    ground: '#17332A',
    ink: '#F4EAD6',
    ...shots('prathaa'),
    fullSpan: 'the first look to the loom',
    title: 'Prathaa Design Studio: bridal boutique website design',
    description: 'A website for an Indian wedding wear studio in Corona, CA, with a color picker, a fabric guide and a page for each city it visits with a pop-up shop.',
    brief: 'Prathaa makes lehengas, sarees and sherwanis. You can visit the studio in Corona or a pop-up in Phoenix, Las Vegas or the Bay Area.',
    approach: [
      'People want to feel the fabric before they order, so the site is built around booking a visit.',
      'It also shows how an outfit gets made and explains eight fabrics in plain English.',
    ],
    built: [
      { h: 'Color picker', p: 'Six fabric swatches, each with an outfit.' },
      { h: 'City pages', p: 'One for Corona and one for each pop-up.' },
      { h: 'Inquiry form', p: 'Asks for the event date, city and colors.' },
    ],
    stack: 'Astro',
  },
  {
    slug: 'feteio',
    name: 'Fêteio',
    kind: 'Software for wedding planners',
    line: 'The home page shows the app in the middle of a wedding day.',
    url: 'https://feteio.com/',
    host: 'feteio.com',
    ground: '#DCCDE3',
    ink: '#391936',
    ...shots('feteio'),
    title: 'Fêteio: website design for wedding planning software',
    description: 'Website design for Fêteio, software founded by a working wedding coordinator that puts the timeline, vendors and checklist on one link.',
    brief: 'Fêteio puts a wedding’s timeline, vendors and checklist on one link. A wedding coordinator started it.',
    approach: [
      'Planners have seen plenty of feature lists. This page shows a run sheet at 2:14 in the afternoon: the florist has arrived and the ceremony is next.',
    ],
    built: [
      { h: 'App screens', p: 'Built in code, so they stay sharp on any device.' },
      { h: 'Two paths', p: 'One for planners, one for couples.' },
      { h: 'Pricing', p: 'One price and a free trial, right at the top.' },
    ],
    stack: 'Astro, Tailwind CSS',
    status: 'Launching soon',
  },
  {
    slug: 'karanobe-photography',
    name: 'KaranObe Photography',
    kind: 'Photography website concept',
    line: 'Drag the sun and the light changes.',
    url: 'https://photography.karanobe.com/',
    host: 'photography.karanobe.com',
    ground: '#FFC98A',
    ink: '#1B1440',
    ...shots('photography'),
    fullSpan: 'first light to golden hour',
    title: 'KaranObe Photography: a photographer website concept',
    description: 'A concept website for a wedding photographer, designed around one day of light, with a sky you can drag and a working golden hour calculator.',
    brief: 'This is a concept. There’s no studio, and the photos are credited stock.',
    approach: [
      'Photographers plan around light, so the home page follows one wedding day from dawn to night. Each section explains what the light is doing at that hour.',
    ],
    built: [
      { h: 'Draggable sun', p: 'Moves one photo from dawn to night.' },
      { h: 'Golden hour calculator', p: 'Enter a date and place to get the time.' },
      { h: 'Fast pages', p: 'No framework, trackers or cookies.' },
    ],
    stack: 'HTML, CSS, JavaScript',
    status: 'Concept site',
  },
  {
    slug: 'told-beautifully',
    name: 'Told Beautifully',
    kind: 'Personalized wedding and family prints',
    line: 'Type a name and date, and the print updates live.',
    url: 'https://toldbeautifully-hdnb.vercel.app/',
    host: 'toldbeautifully-hdnb.vercel.app',
    ground: '#CFCDC4',
    ink: '#2B1416',
    ...shots('told-beautifully'),
    title: 'Told Beautifully: online store for wedding prints',
    description: 'An online store for personalized wedding, birth and travel prints, with a live editor that shows the exact proof before checkout.',
    brief: 'Told Beautifully turns a photo and a date into an art print for weddings, births, trips and pets.',
    approach: [
      'With most personalized gifts, you order and wait for a proof. Here the proof is on the screen while you type.',
    ],
    built: [
      { h: 'Live editor', p: 'What you see is what gets printed.' },
      { h: 'Date details', p: 'The weekday, moon phase, birthstone and flower fill in automatically.' },
      { h: 'Six designs', p: 'They share one layout system, so adding more is easy.' },
    ],
    stack: 'Next.js, React',
    status: 'Launching soon',
  },
];

export const bySlug = (slug: string) => {
  const p = projects.find((x) => x.slug === slug);
  if (!p) throw new Error(`Unknown project: ${slug}`);
  return p;
};

export const otherWork = [
  { name: 'BuiltByNate', kind: 'Personal trainer, Orange, CA', url: 'https://www.coachnatetntfitness.com/', shot: img('built-by-nate') },
  { name: 'Jawandha Injury Law', kind: 'Law firm, San Ramon, CA', url: 'https://jillaw.com/', shot: img('jillaw') },
  { name: 'Train With Dan', kind: 'Strength coach, Orange, CA', url: 'https://trainwithdanww.com/', shot: img('train-with-dan') },
  { name: 'The Audacity Times', kind: 'Newspaper print store', url: 'https://theaudacitytimes.vercel.app/', shot: img('audacity') },
  { name: 'Sugarloom Cookies', kind: 'Bakery, demo site', url: 'https://sugarloom-cookies.vercel.app/', shot: img('sugarloom') },
  { name: 'Apex Prints', kind: 'Art print store', url: 'https://apexprints.vercel.app/', shot: img('apex') },
  { name: 'Fresh Eats', kind: 'Meal delivery', url: 'https://fresheats.karanobe.com/', shot: img('fresh-eats') },
  { name: 'The Method', kind: 'Workout plans with 3D demos', url: 'https://dailyshred.vercel.app/', shot: img('40-min') },
];
