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
    line: 'Three planning packages a couple can compare before they ever pick up the phone.',
    url: 'https://sprigandivy.com/',
    host: 'sprigandivy.com',
    ground: '#DCCBAE',
    ink: '#2A2014',
    ...shots('sprig-and-ivy'),
    fullSpan: 'the first look to the reviews',
    title: 'Sprig & Ivy: wedding planner website design',
    description: 'How I designed and built the website for Sprig & Ivy, a wedding and event planner in Orange County, CA, with a page for each planning package.',
    brief: 'Sprig & Ivy plans weddings, showers, birthdays and everything around them. The site has two jobs: set the mood, then make the next step obvious.',
    approach: [
      'Soft photography and quiet type open the page, and the button asks the question every couple has first: is our date free? The planner’s own story comes next, then a wall of wedding photos, because people hire a person for a day like this.',
      'Then the practical part. Day-of coordination, partial planning and full planning sit side by side, each one building on the last. Every package also has its own page with the full list of what’s included, so couples know what fits before they get in touch.',
    ],
    built: [
      { h: 'Packages that compare easily', p: 'Three levels of planning, side by side, with the most popular one marked.' },
      { h: 'A page for every package', p: 'Everything included, item by item, so a search for day-of coordination lands in the right place.' },
      { h: 'Questions answered early', p: 'What a planner costs, how far ahead to book, and whether a venue coordinator is enough.' },
    ],
    stack: 'Astro',
  },
  {
    slug: 'tania-oberoi',
    name: 'Tania Oberoi',
    kind: 'Custom bridal designer',
    place: 'California',
    line: 'Brides start with a color. So the whole site does too.',
    url: 'https://taniaoberoi.vercel.app/',
    host: 'taniaoberoi.vercel.app',
    ground: '#F3D0D5',
    ink: '#520A2A',
    ...shots('tania'),
    title: 'Tania Oberoi: bridal designer website design',
    description: 'A website design for a custom Indian bridal and party wear designer in California, where brides explore real outfits by color, from rani to ivory.',
    brief: 'Tania Oberoi designed custom Indian bridal and party wear in California. The studio is no longer taking orders, so I redesigned its site as a portfolio piece, built around the first question most brides answer: what color?',
    approach: [
      'The first screen asks you to find your color. Pick a swatch of real embroidery and the page changes with it: the background, the photograph and the name of the shade.',
      'The gallery follows the same idea. Brides are arranged by color, from rani pink and marigold to sage and ivory, so someone with a shade in mind goes straight to the outfits that match. Lead times and appointment questions are answered on the services page, before the consultation form.',
    ],
    built: [
      { h: 'A color picker made of fabric', p: 'Five embroidered swatches that restyle the first screen.' },
      { h: 'A gallery sorted by shade', p: 'Eight colors, each with its own outfits and a line about it.' },
      { h: 'A consultation form that listens', p: 'It asks for the occasion, the date and the colors you keep coming back to.' },
    ],
    stack: 'Astro',
    status: 'Portfolio project',
  },
  {
    slug: 'prathaa-design-studio',
    name: 'Prathaa Design Studio',
    kind: 'Indian wedding wear',
    place: 'Corona, CA',
    line: 'Pick a cloth and the page dresses to match. Then book a visit and feel the real thing.',
    url: 'https://prathaadesignstudio.com/',
    host: 'prathaadesignstudio.com',
    ground: '#17332A',
    ink: '#F4EAD6',
    ...shots('prathaa'),
    fullSpan: 'the first look to the loom',
    title: 'Prathaa Design Studio: bridal boutique website design',
    description: 'A website for an Indian wedding wear studio in Corona, CA, with a cloth picker, a fabric guide and a page for each city it visits with a pop-up shop.',
    brief: 'Prathaa makes bridal lehengas, sarees and sherwanis. People visit the studio in Corona by appointment, or meet it at pop-up shops in Phoenix, Las Vegas and the Bay Area.',
    approach: [
      'Clothes like these are chosen by touch, and a website can’t offer that. So the site gets as close as it can. You start by picking a cloth, and the page changes to match the one in your hand.',
      'From there it teaches. An outfit is followed from the loom to the last fitting, eight fabrics are explained in plain words, and each wedding event gets its own palette. By the time someone books a visit, they know what to ask for.',
    ],
    built: [
      { h: 'A cloth picker', p: 'Six swatches, from sindoor red to moonlit silver, each with an outfit to match.' },
      { h: 'A page for every city', p: 'Corona and each pop-up stop have their own page, so people nearby can find them.' },
      { h: 'An inquiry form with swatches', p: 'It asks for the event date, the city and the colors you are drawn to.' },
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
    kind: 'Photography website concept',
    line: 'A concept for a photographer who doesn’t exist. Drag the sun and the whole day changes.',
    url: 'https://photography.karanobe.com/',
    host: 'photography.karanobe.com',
    ground: '#FFC98A',
    ink: '#1B1440',
    ...shots('photography'),
    fullSpan: 'first light to golden hour',
    title: 'KaranObe Photography: a photographer website concept',
    description: 'A concept website for a wedding photographer, designed around one day of light, with a sky you can drag and a working golden hour calculator.',
    brief: 'The studio is imaginary and the website is real. KaranObe Photography is a portfolio project of mine: no clients, no bookings, and wedding pictures that are credited stock photographs.',
    approach: [
      'Most photography sites open with a grid. Photographers talk about something else: when the light will be good. So the home page is a single wedding day, and the background moves from pink dawn through noon and sunset to a dark blue night.',
      'Each stop on the way explains what the light is doing at that hour. Couples learn how a photographer thinks while they look at pictures, which is a better introduction than a list of adjectives.',
    ],
    built: [
      { h: 'A sky you can drag', p: 'Move the sun and one photograph shifts from dawn to noon, golden hour and night.' },
      { h: 'A golden hour calculator', p: 'Pick a date and a place, and it works out when to have the couple outside.' },
      { h: 'Light on its feet', p: 'No framework, trackers or cookies, and every photo is served in several sizes.' },
    ],
    stack: 'HTML, CSS, JavaScript',
    status: 'Concept site',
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
