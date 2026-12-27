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
    description: 'Website design for wedding planners and coordinators. Packages couples can compare, galleries that load fast and inquiry forms that ask for the date.',
    h1: 'Wedding planner website design',
    intro: 'Couples hire a planner because they want someone calm and in control. Your website has a few seconds to feel like that person.',
    feature: 'sprig-and-ivy',
    featureLabel: 'Sprig & Ivy, a planner in Orange County',
    featureNote: 'This is a live site I built for a planner who offers three levels of service. Each part is there for a reason.',
    notes: [
      { y: 0.09, h: 'The style, then the date', p: 'One photograph, one line, and a button that says “Check your date”. That is the first thing a couple wants to know.' },
      { y: 0.2, h: 'The person behind it', p: 'They will share a very long day with you. Your face and your story belong near the top.' },
      { y: 0.36, h: 'Weddings, big enough to feel', p: 'Photos that run edge to edge, with the venue named. Couples look for a place like theirs.' },
      { y: 0.58, h: 'Packages side by side', p: 'Day-of, partial and full planning, so people arrive at the first call knowing roughly what they want.' },
      { y: 0.71, h: 'The questions they are shy about', p: 'What does a planner cost? My venue has a coordinator, so do I need one? Answer it here and you stop answering it by email.' },
      { y: 0.88, h: 'Kind words you can check', p: 'Each review has a name, a service, a year and where it was posted.' },
    ],
    pagesHead: 'What a planner’s site needs',
    pages: [
      { h: 'Services', p: 'A page for each level of planning, with what is included and who it suits. Starting prices if you want fewer calls that go nowhere.' },
      { h: 'Real weddings', p: 'One page per event, named by venue and city. Couples search for their venue, and these pages are how they find you.' },
      { h: 'Inquiry form', p: 'Date, venue, guest count and level of help. Short enough to finish on a phone, useful enough to answer properly.' },
      { h: 'About', p: 'Who will be there on the day, and how you work with vendors and family.' },
    ],
    search: ['wedding planner in Irvine', 'day-of coordinator Orange County', 'partial wedding planning cost', 'planner for a Laguna Beach wedding'],
    also: ['feteio', 'karanobe-photography'],
    faqs: [
      { q: 'Should I put my planning prices on my website?', a: 'A starting price usually helps. It lets couples rule themselves in or out, so more of your calls are with people who can book you. If your work is all custom, a “most couples spend from” line does the same job.' },
      { q: 'I only do day-of coordination. Do I need a full site?', a: 'No. Website in a Day covers up to five pages, but one good page is enough to start: your story, what is included, a few photos, reviews and a form.' },
      { q: 'Can you connect my planning software?', a: 'Usually, yes. If your software gives you an inquiry form or booking link, I can build it into the site or send the site’s own form to the inbox you already use.' },
    ],
  },
  {
    slug: 'wedding-photographer-websites',
    formType: 'Photographer or videographer',
    card: 'Photographers',
    cardLine: 'and filmmakers',
    title: 'Wedding Photographer Website Design in a Day | $500',
    description: 'Website design for wedding photographers and videographers, built in Orange County, CA. Fast galleries, clear packages and an inquiry form that asks the date.',
    h1: 'Wedding photographer website design',
    intro: 'Couples choose a photographer with their eyes. Your site should put the pictures first, load them quickly, then ask for the date.',
    feature: 'karanobe-photography',
    featureLabel: 'KaranObe Photography, a concept site',
    featureNote: 'This one is a concept: no studio, no clients, and credited stock photographs. I made it to show what a photographer’s site could be.',
    notes: [
      { y: 0.08, h: 'One picture, full width', p: 'Lead with a single image that sums up how you see. A slideshow asks people to wait for your best work.' },
      { y: 0.24, h: 'Say who you are early', p: 'Here it explains the concept. On yours, it is your name, where you work and the kind of day you love.' },
      { y: 0.42, h: 'Tell the day in order', p: 'The dress by the window comes first and the party comes last. Couples picture their own day as they scroll.' },
      { y: 0.72, h: 'A line about the light', p: 'A sentence on how you handle midday sun says more about your skill than a paragraph of praise.' },
      { y: 0.9, h: 'Let one frame fill the screen', p: 'Save it for the picture you would hang on a wall. It lands harder after the small ones.' },
    ],
    pagesHead: 'What a photographer’s site needs',
    pages: [
      { h: 'Portfolio', p: 'A tight edit, sized for each screen and loaded as people scroll, so it stays sharp and quick on a phone.' },
      { h: 'Full weddings', p: 'Whole days from start to finish, each titled by venue and city, which is also how couples search.' },
      { h: 'Investment', p: 'Packages, what is included and when galleries arrive.' },
      { h: 'Inquiry form', p: 'The date comes first, so you know if you are free before you write back.' },
    ],
    search: ['Orange County wedding photographer', 'elopement photographer Big Bear', 'photographer for a Newport Beach wedding', 'wedding videographer near me'],
    also: ['told-beautifully', 'sprig-and-ivy'],
    faqs: [
      { q: 'Will my photos stay sharp?', a: 'Yes. Each photo is saved at several sizes in modern formats, and the visitor’s screen picks the right one. They look crisp and still load quickly.' },
      { q: 'Can I keep my client gallery service?', a: 'Yes. Your site handles getting booked. Private galleries stay where they are, and I can link to them so the move feels seamless.' },
      { q: 'Is KaranObe Photography a real studio?', a: 'No. It is a design concept, so you can see my ideas for a photographer’s site without a client’s business at stake. For sites made for real businesses, look at Sprig & Ivy and Prathaa Design Studio.' },
    ],
  },
  {
    slug: 'wedding-venue-websites',
    formType: 'Venue',
    card: 'Venues',
    cardLine: 'and estates',
    title: 'Wedding Venue Website Design in Orange County | $500',
    description: 'Website design for wedding venues, estates and event spaces. Show the place, answer capacity and catering questions, and book more private tours.',
    h1: 'Wedding venue website design',
    intro: 'The venue is often the first thing a couple books. Your site should make them want to stand in the space, then make it easy to come and see it.',
    feature: 'feteio',
    featureLabel: 'Fêteio, software for running the day',
    featureNote: 'I have not built a venue site yet, so this is the closest work I can show you. It takes something complicated, a whole wedding day, and makes it easy to picture. A venue site has the same job.',
    notes: [
      { y: 0.09, h: 'The promise in a few words', p: 'For a venue, that is the place, the setting and how many guests it holds.' },
      { y: 0.26, h: 'Show it in use', p: 'An empty room is hard to imagine. Show it set for dinner, at the ceremony, after dark.' },
      { y: 0.36, h: 'The facts in one row', p: 'Here it is weddings and price. For you, it is seated capacity, standing capacity and season.' },
      { y: 0.52, h: 'Walk through the day', p: 'Arrival, ceremony, cocktails, dinner. Let couples follow the day from space to space.' },
      { y: 0.83, h: 'Who does what', p: 'Here it is a list of vendors. For a venue, say what is included and what couples bring themselves.' },
    ],
    pagesHead: 'What a venue’s site needs',
    pages: [
      { h: 'Spaces', p: 'A page for each room or lawn, with capacity, floor plan and photos taken at the hour people will use it.' },
      { h: 'Weddings here', p: 'Real events by season and size. Planners and photographers will link to these, which helps you in search.' },
      { h: 'The practical page', p: 'Catering, alcohol, music curfew, parking, rain plan, getting-ready rooms. The questions behind every tour.' },
      { h: 'Book a tour', p: 'Preferred date, guest count and a choice of tour times. This is the button the whole site leads to.' },
    ],
    search: ['outdoor wedding venues Orange County', 'wedding venue for 80 guests', 'San Juan Capistrano wedding venue', 'venues that allow outside catering'],
    also: ['sprig-and-ivy', 'karanobe-photography'],
    faqs: [
      { q: 'Couples already find us on listing sites. Why invest in our own?', a: 'Couples who find you on a listing site will often look you up next. Your own site is the only place where a dozen other venues are not one tap away, and the inquiry comes straight to you.' },
      { q: 'Can couples book a tour online?', a: 'Yes. I can connect the scheduling tool you use now, or build a request form that sends you the date, guest count and preferred times.' },
      { q: 'Do we need new photos?', a: 'Not always. I can start with the ones you have and tell you which shots are missing. If you do need more, a photographer who has already worked at your venue is a good person to ask.' },
    ],
  },
  {
    slug: 'bridal-boutique-websites',
    formType: 'Bridal boutique or designer',
    card: 'Bridal studios',
    cardLine: 'and designers',
    title: 'Bridal Boutique Website Design | Lookbooks & Appointments',
    description: 'Website design for bridal boutiques, designers and South Asian bridal wear. Full-screen lookbooks, appointment booking and online stores.',
    h1: 'Bridal boutique website design',
    intro: 'A bride looks at a hundred dresses on her phone before she tries on one. Your site has to get her from the photo to the fitting room.',
    feature: 'prathaa-design-studio',
    featureLabel: 'Prathaa Design Studio, bridal wear in Corona',
    featureNote: 'These are clothes people want to touch before they choose. The website’s job is to make them book the visit. Follow it down the page.',
    notes: [
      { y: 0.08, h: 'What you sell and where', p: 'Indian wedding wear, from a studio in Corona and pop-up shops in three more places. The right person knows at once.' },
      { y: 0.17, h: 'Something to play with', p: 'Pick a cloth and the outfit changes. It is the closest a phone gets to a rail of fabric.' },
      { y: 0.38, h: 'A way in for everyone', p: 'The bride, the groom, and everyone else on the guest list. Families shop together.' },
      { y: 0.66, h: 'Where to find you', p: 'Every city on one list, each with a way to ask for the next date.' },
      { y: 0.88, h: 'Why it takes months', p: 'Weaving, dyeing, embroidery. Once people see the work, the price and the wait make sense.' },
    ],
    pagesHead: 'What a bridal site needs',
    pages: [
      { h: 'Collections', p: 'By occasion and by wearer, with photos large enough to see the fabric.' },
      { h: 'Appointments', p: 'Event date, occasion and budget, so you can have the right pieces ready.' },
      { h: 'Before you visit', p: 'What to bring, how many guests, how long custom orders take, how alterations work.' },
      { h: 'Your brides', p: 'Finished looks on real people. The most persuasive page on the site.' },
    ],
    search: ['bridal lehenga Orange County', 'bridal boutique appointment near me', 'custom sherwani California', 'Indian wedding outfits Artesia'],
    also: ['tania-oberoi', 'told-beautifully'],
    faqs: [
      { q: 'Can I sell online as well as by appointment?', a: 'Yes. You can keep bridal by appointment and sell accessories or party wear online. Stores start at $1,500, on Shopify or a custom build.' },
      { q: 'I add new pieces every week. Can I update it myself?', a: 'Yes. A store comes with Shopify’s own editor. For a lookbook site, I can set up a simple way for you to add photos, or handle it for you under the $50 a month care plan.' },
      { q: 'Do you have experience with South Asian bridal wear?', a: 'Yes. I built the site for Prathaa Design Studio, which makes Indian wedding wear in Corona. My portfolio also has Tania Oberoi, a site designed for custom Indian bridal wear.' },
    ],
  },
];
