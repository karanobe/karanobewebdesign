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
    line: 'Three planning packages a couple can compare before they ever pick up the phone.',
    url: 'https://sprigandivy.com/',
    host: 'sprigandivy.com',
    ground: '#DCCBAE',
    ink: '#2A2014',
    ...shots('sprig-and-ivy'),
    title: 'Sprig & Ivy: wedding planner website design',
    description: 'How I designed and built the website for Sprig & Ivy, a wedding and event planner in Orange County, CA, with packages couples can compare.',
    brief: 'Sprig & Ivy plans weddings, showers, birthdays and everything around them. The site has two jobs: set the mood, then make the next step obvious.',
    approach: [
      'Soft photography and quiet type open the page, so a couple knows the style in a second. The planner’s own story comes next, because people hire a person for a day like this.',
      'Then the practical part. Day-of coordination, partial planning and full planning sit side by side, each one building on the last. Couples can work out what fits before they get in touch, which makes the first conversation a better one.',
    ],
    built: [
      { h: 'Packages that compare easily', p: 'Three levels of planning, side by side, with the most popular one marked.' },
      { h: 'Questions answered early', p: 'What a planner does and why a day-of coordinator helps, in plain words.' },
      { h: 'A lighter build', p: 'Rebuilt from plain HTML to Astro, so it is quick to load and simple to update.' },
    ],
    stack: 'Astro',
  },
  {
    slug: 'prathaa-design-studio',
    name: 'Prathaa Design Studio',
    kind: 'Bridal and party wear',
    place: 'Corona, CA',
    line: 'A lookbook that shows the embroidery up close, and an appointment form that asks the right things.',
    url: 'https://prathaadesignstudio.vercel.app/',
    host: 'prathaadesignstudio.vercel.app',
    ground: '#17332A',
    ink: '#F4EAD6',
    ...shots('prathaa'),
    title: 'Prathaa Design Studio: bridal boutique website design',
    description: 'A website for an appointment-only Indian bridal and party wear studio in Corona, CA, with a full-screen lookbook and event-based booking form.',
    brief: 'Prathaa is a boutique for bridal lehengas, sarees, sherwanis and party wear. Visits are by appointment, so the website works as the shop window.',
    approach: [
      'The clothes are the reason to visit, so the page is dark and quiet and the color comes from the garments. Collections for the bride, for women and for men each get their own way in.',
      'The appointment form asks about the occasion and the date. By the time someone walks through the door, the studio already knows what to pull from the racks.',
    ],
    built: [
      { h: 'A full-screen lookbook', p: 'Opens large enough to see the needlework, and works from the keyboard too.' },
      { h: 'A form built around the event', p: 'Occasion and date come first, so the studio can prepare for the visit.' },
      { h: 'Ready for local search', p: 'Structured data tells Google where the studio is and which areas it serves.' },
    ],
    stack: 'Astro',
  },
  {
    slug: 'feteio',
    name: 'Fêteio',
    kind: 'Software for wedding planners',
    line: 'A product page that shows a wedding day running, instead of describing one.',
    url: 'https://feteio.com/',
    host: 'feteio.com',
    ground: '#DCCDE3',
    ink: '#391936',
    ...shots('feteio'),
    title: 'Fêteio: website design for wedding planning software',
    description: 'Website design for Fêteio, software founded by a working wedding coordinator that puts the timeline, vendors and checklist on one link.',
    brief: 'Fêteio gives planners one place to run the day: the timeline, vendors, shot list and checklist, on a single link the couple and team can open. It was founded by a working wedding coordinator.',
    approach: [
      'Planners have seen plenty of feature lists. So the site shows the product working: a run sheet at 2:14 in the afternoon, the florist just arrived, the ceremony up next.',
      'Those screens are built into the page rather than pasted in as pictures, which keeps them sharp on every device. Planners and couples each get their own path, because they need to hear different things.',
    ],
    built: [
      { h: 'Screens made of real page elements', p: 'Run sheets, vendor check-ins and phones, drawn in code.' },
      { h: 'Two clear paths', p: 'One for planners deciding whether to sign up, one for the couples they invite.' },
      { h: 'Pricing in plain sight', p: 'One price and a free trial, stated in the first screen.' },
    ],
    stack: 'Astro, Tailwind CSS',
    status: 'Launching soon',
  },
  {
    slug: 'karanobe-photography',
    name: 'KaranObe Photography',
    kind: 'Wedding photographer',
    place: 'Orange County, CA',
    line: 'My own photography business. Galleries first, prices second, then a form that asks for the date.',
    url: 'https://photography.karanobe.com/',
    host: 'photography.karanobe.com',
    ground: '#2B211B',
    ink: '#F6EDE2',
    ...shots('photography'),
    title: 'KaranObe Photography: wedding photographer website design',
    description: 'The website for my own wedding photography business in Orange County, CA: galleries first, published packages and a short date-led inquiry form.',
    brief: 'This one is mine. I photograph weddings, elopements and engagements in California, and this is the site I built to book them.',
    approach: [
      'A couple decides on a photographer by looking, so the galleries lead and the words stay out of the way. Mountain, beach and formal weddings are kept apart, because people search for a day that looks like theirs.',
      'Starting prices are published for each kind of session. The inquiry form is short and asks for the event date, which is the first thing a photographer needs to know.',
    ],
    built: [
      { h: 'Galleries by type of day', p: 'Mountain, beach and formal, so couples find a wedding like their own.' },
      { h: 'Prices on the page', p: 'Elopement, wedding and engagement packages, each with a starting price.' },
      { h: 'Smooth page changes', p: 'Moving between galleries feels like turning a page.' },
    ],
    stack: 'Astro, Tailwind CSS',
  },
  {
    slug: 'tania-madahar',
    name: 'Tania Madahar',
    kind: 'Custom bridal designer',
    place: 'California',
    line: 'Custom Indian bridal wear, with every appointment question answered before it is asked.',
    url: 'https://taniamadahar.vercel.app/',
    host: 'taniamadahar.vercel.app',
    ground: '#EFD9CF',
    ink: '#3B2019',
    ...shots('tania'),
    title: 'Tania Madahar: bridal designer website design',
    description: 'A website for a custom Indian bridal wear designer in California, with a gallery of real brides and clear answers about appointments and timelines.',
    brief: 'Tania Madahar designs custom Indian bridal and party wear from an appointment-only studio in California. The site brings in consultations and prepares people for them.',
    approach: [
      'The first screen puts you in the studio, among the racks. From there it is a short path: the designer, the brides, and what they said afterward.',
      'Custom clothing raises a lot of practical questions. How long does bridal wear take? What should I bring? The answers are on the page, so the consultation can be about the outfit.',
    ],
    built: [
      { h: 'Booking always in reach', p: 'The consultation button stays in the header and closes the page.' },
      { h: 'Real brides', p: 'A dedicated page for finished pieces on the people who wore them.' },
      { h: 'Nine questions, answered', p: 'Turnaround times, alterations, guests, returns and payment, all in one place.' },
    ],
    stack: 'Custom build on Vercel',
  },
  {
    slug: 'told-beautifully',
    name: 'Told Beautifully',
    kind: 'Personalized wedding and family prints',
    line: 'Type a name and a date, and watch the finished print design itself.',
    url: 'https://toldbeautifully-hdnb.vercel.app/',
    host: 'toldbeautifully-hdnb.vercel.app',
    ground: '#CFCDC4',
    ink: '#2B1416',
    ...shots('told-beautifully'),
    title: 'Told Beautifully: online store for wedding prints',
    description: 'An online store for personalized wedding, birth and travel prints, with a live editor that shows the exact proof before checkout.',
    brief: 'Told Beautifully turns a photo and a date into a designed art print. Weddings, births, trips, pets and love notes each have their own layout.',
    approach: [
      'Personalized gifts usually mean ordering and then waiting for a proof. Here the print responds as you type. The weekday, moon phase, birthstone and flower are worked out from the date.',
      'What you see on the screen is what gets printed, so nobody has to wait for a proof before they can order.',
    ],
    built: [
      { h: 'A live print editor', p: 'The exact proof is on screen before checkout.' },
      { h: 'Details worked out for you', p: 'Weekday, moon, birthstone and flower come from the date.' },
      { h: 'One system, six designs', p: 'Every print shares the same layout rules, so new designs are quick to add.' },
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
  { name: '40-Min Method', kind: 'Training programs', url: 'https://dailyshred.vercel.app/', shot: img('40-min') },
];
