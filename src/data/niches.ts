export interface Niche {
  slug: string;
  formType: string;
  card: string;
  cardLine: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  feature: string;
  featureLabel: string;
  featureNote: string;
  /** y is the position down the full-page screenshot, 0 to 1 */
  notes: { y: number; h: string; p: string }[];
  pagesHead: string;
  pages: { h: string; p: string }[];
  search: string[];
  also: string[];
  faqs: { q: string; a: string }[];
}

export const niches: Niche[] = [
  {
    slug: 'wedding-planner-websites',
    formType: 'Wedding planner',
    card: 'Planners',
    cardLine: 'and coordinators',
    title: 'Wedding Planner Website Design in Orange County | $500',
    description: 'Website in a Day for wedding planners and coordinators: $500 for up to five pages. For planners in Orange, Anaheim, Irvine and all of Orange County.',
    h1: 'Wedding planner website design',
    intro: 'Couples want a planner who’s calm and organized. Your website should look that way too.',
    feature: 'sprig-and-ivy',
    featureLabel: 'Sprig & Ivy, a planner in Orange County',
    featureNote: 'I built this for a planner in Orange County.',
    notes: [
      { y: 0.09, h: 'Check your date', p: 'That’s what couples ask first, so it’s the main button.' },
      { y: 0.2, h: 'Meet the planner', p: 'They’ll spend the whole day with you. Introduce yourself early.' },
      { y: 0.36, h: 'Real weddings', p: 'Big photos, with the venue named.' },
      { y: 0.58, h: 'Three packages', p: 'Day-of, partial and full, side by side.' },
      { y: 0.71, h: 'Common questions', p: 'Including what a planner costs.' },
      { y: 0.88, h: 'Reviews', p: 'With names, years and where they were posted.' },
    ],
    pagesHead: 'What a planner’s site needs',
    pages: [
      { h: 'Services', p: 'A page per package, with what’s included.' },
      { h: 'Real weddings', p: 'One page per event, with the venue in the title. Couples search by venue.' },
      { h: 'Inquiry form', p: 'Date, venue and guest count. Keep it short.' },
      { h: 'About', p: 'Who’ll be there on the day.' },
    ],
    search: ['wedding planner in Irvine', 'day-of coordinator Orange County', 'partial wedding planning cost', 'planner for a Laguna Beach wedding'],
    also: ['feteio', 'karanobe-photography'],
    faqs: [
      { q: 'Should I put my planning prices on my website?', a: 'I’d at least list a starting price. It saves you calls with couples outside your range.' },
      { q: 'I only do day-of coordination. Do I need five pages?', a: 'No. One good page with your story, photos, reviews and a form is plenty.' },
      { q: 'Can you connect my planning software?', a: 'Usually. If it has an inquiry form or booking link, I can add it to your site.' },
    ],
  },
  {
    slug: 'wedding-photographer-websites',
    formType: 'Photographer or videographer',
    card: 'Photographers',
    cardLine: 'and filmmakers',
    title: 'Wedding Photographer Website Design in Orange County | $500',
    description: 'Website in a Day for wedding photographers and videographers: $500 for up to five pages. Based in Orange, CA, near Anaheim, Tustin and Irvine.',
    h1: 'Wedding photographer website design',
    intro: 'Couples pick a photographer by the photos. Your site should load them fast and ask for the date.',
    feature: 'karanobe-photography',
    featureLabel: 'KaranObe Photography, a concept site',
    featureNote: 'This is a concept I made with stock photos. The studio isn’t real.',
    notes: [
      { y: 0.08, h: 'One photo, full width', p: 'Lead with your best shot and skip the slideshow.' },
      { y: 0.24, h: 'Who you are', p: 'On yours: your name, where you work and what you like to shoot.' },
      { y: 0.42, h: 'The day in order', p: 'Getting ready first, party last.' },
      { y: 0.72, h: 'A note about light', p: 'One line on how you handle midday sun tells couples a lot.' },
      { y: 0.9, h: 'One frame, full screen', p: 'Save it for the photo you’d print big.' },
    ],
    pagesHead: 'What a photographer’s site needs',
    pages: [
      { h: 'Portfolio', p: 'A short edit that loads fast on a phone.' },
      { h: 'Full weddings', p: 'Start to finish, titled by venue and city.' },
      { h: 'Pricing', p: 'Packages, what’s included and when galleries arrive.' },
      { h: 'Inquiry form', p: 'Ask for the date first so you know if you’re free.' },
    ],
    search: ['Orange County wedding photographer', 'elopement photographer Big Bear', 'photographer for a Newport Beach wedding', 'wedding videographer near me'],
    also: ['told-beautifully', 'sprig-and-ivy'],
    faqs: [
      { q: 'Will my photos stay sharp?', a: 'Yes. Each photo is saved in a few sizes, so every screen gets the right one.' },
      { q: 'Can I keep my client gallery service?', a: 'Yes. Leave it where it is and I’ll link to it.' },
      { q: 'Is KaranObe Photography a real studio?', a: 'No, it’s a concept. For real businesses, look at Sprig & Ivy or Prathaa Design Studio.' },
    ],
  },
  {
    slug: 'wedding-venue-websites',
    formType: 'Venue',
    card: 'Venues',
    cardLine: 'and estates',
    title: 'Wedding Venue Website Design in Orange County | $500',
    description: 'Website in a Day for wedding venues and event spaces: $500 for up to five pages. For venues in Orange, Santa Ana, Villa Park and Orange County.',
    h1: 'Wedding venue website design',
    intro: 'Couples often book the venue first. Your site should get them in for a tour.',
    feature: 'feteio',
    featureLabel: 'Fêteio, software for running the day',
    featureNote: 'I haven’t built a venue site yet. This is the closest thing: a site for software that runs the wedding day.',
    notes: [
      { y: 0.09, h: 'Say what it is', p: 'For you, that’s the place, the setting and the guest count.' },
      { y: 0.26, h: 'Show it in use', p: 'Empty rooms are hard to picture. Show dinner, or the ceremony.' },
      { y: 0.36, h: 'Key facts in one row', p: 'Seated capacity, standing capacity, season.' },
      { y: 0.52, h: 'Walk through the day', p: 'Take couples from arrival to dinner, space by space.' },
      { y: 0.83, h: 'Who does what', p: 'What you include and what couples bring.' },
    ],
    pagesHead: 'What a venue’s site needs',
    pages: [
      { h: 'Spaces', p: 'Capacity, floor plan and photos for each one.' },
      { h: 'Past weddings', p: 'Planners and photographers will link to these, which helps on Google.' },
      { h: 'Details', p: 'Catering, alcohol, curfew, parking, rain plan.' },
      { h: 'Book a tour', p: 'Date, guest count and preferred times.' },
    ],
    search: ['outdoor wedding venues Orange County', 'wedding venue for 80 guests', 'San Juan Capistrano wedding venue', 'venues that allow outside catering'],
    also: ['sprig-and-ivy', 'karanobe-photography'],
    faqs: [
      { q: 'Couples already find us on listing sites. Why have our own?', a: 'They’ll often look you up next, and your own site isn’t full of other venues.' },
      { q: 'Can couples book a tour online?', a: 'Yes. I can connect your scheduling tool or build a request form.' },
      { q: 'Do we need new photos?', a: 'Maybe not. I’ll start with what you have and tell you if anything’s missing.' },
    ],
  },
  {
    slug: 'bridal-boutique-websites',
    formType: 'Bridal boutique or designer',
    card: 'Bridal studios',
    cardLine: 'and designers',
    title: 'Bridal Boutique Website Design in Orange County | $500',
    description: 'Bridal boutique websites in a day: $500 for up to five pages. Online stores from $1,500. For studios in Orange, Anaheim, Tustin and Orange County.',
    h1: 'Bridal boutique website design',
    intro: 'Brides scroll through a lot of dresses before they try one on. Your site should get them into the shop.',
    feature: 'prathaa-design-studio',
    featureLabel: 'Prathaa Design Studio, bridal wear in Corona',
    featureNote: 'This one is built to book studio visits, because the clothes are better in person.',
    notes: [
      { y: 0.1, h: 'What and where', p: 'Indian wedding wear from a studio in Corona, plus pop-ups.' },
      { y: 0.19, h: 'Pick a color', p: 'The outfit and the background change to match.' },
      { y: 0.37, h: 'Shop by person', p: 'Bride, groom, family and guests.' },
      { y: 0.67, h: 'Every city', p: 'Each one has a link to hear about the next pop-up.' },
      { y: 0.86, h: 'How it’s made', p: 'Weaving, dyeing, embroidery. It helps explain the price too.' },
    ],
    pagesHead: 'What a bridal site needs',
    pages: [
      { h: 'Collections', p: 'Sorted by occasion, with photos big enough to see the fabric.' },
      { h: 'Appointments', p: 'Event date, occasion and budget.' },
      { h: 'Before you visit', p: 'What to bring, who can come and how long orders take.' },
      { h: 'Real brides', p: 'Your pieces on the people who bought them.' },
    ],
    search: ['bridal lehenga Orange County', 'bridal boutique appointment near me', 'custom sherwani California', 'Indian wedding outfits Artesia'],
    also: ['tania-oberoi', 'told-beautifully'],
    faqs: [
      { q: 'Can I sell online as well as by appointment?', a: 'Yes. You could keep bridal by appointment and sell accessories online. Stores start at $1,500.' },
      { q: 'I add new pieces every week. Can I update it myself?', a: 'Yes. Stores come with Shopify’s editor. For other sites, I can set up a simple way to add photos or do it for you on the $50 a month plan.' },
      { q: 'Do you have experience with South Asian bridal wear?', a: 'Yes. I built the Prathaa Design Studio site and designed one for Tania Oberoi.' },
    ],
  },
];
