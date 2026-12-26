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
    title: 'Wedding Planner Website Design in Orange County | From $500',
    description: 'Website design for wedding planners and coordinators. Packages couples can compare, galleries that load fast and inquiry forms that ask for the date.',
    h1: 'Wedding planner website design',
    intro: 'Couples hire a planner because they want someone calm and in control. Your website has a few seconds to feel like that person.',
    feature: 'sprig-and-ivy',
    featureLabel: 'Sprig & Ivy, a planner in Orange County',
    featureNote: 'This is a live site I built for a planner who offers three levels of service. Each part is there for a reason.',
    notes: [
      { y: 0.09, h: 'The style, straight away', p: 'One photograph and one line. A couple knows whether this feels like their wedding before they scroll.' },
      { y: 0.27, h: 'The person behind it', p: 'They will share a very long day with you. Your face and your story belong near the top.' },
      { y: 0.47, h: 'Packages side by side', p: 'Day-of, partial and full planning, so people arrive at the first call knowing roughly what they want.' },
      { y: 0.64, h: 'The questions they are shy about', p: 'What does a planner actually do? Saying it plainly saves you explaining it in every email.' },
      { y: 0.76, h: 'Proof, in pictures and words', p: 'Real events, then reviews with names, places and years.' },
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
      { q: 'I only do day-of coordination. Do I need a full site?', a: 'No. A single page with your story, what is included, a few photos, reviews and a form is enough to start, and it begins at $500.' },
      { q: 'Can you connect my planning software?', a: 'Usually, yes. If your software gives you an inquiry form or booking link, I can build it into the site or send the site’s own form to the inbox you already use.' },
    ],
  },
  {
    slug: 'wedding-photographer-websites',
    formType: 'Photographer or videographer',
    card: 'Photographers',
    cardLine: 'and filmmakers',
    title: 'Wedding Photographer Website Design by a Photographer',
    description: 'Website design for wedding photographers and videographers, from someone who shoots weddings too. Fast galleries, clear packages, date-led inquiries.',
    h1: 'Wedding photographer website design',
    intro: 'I shoot weddings as well as build websites. I know how it feels to hand over a gallery you love and see it load one slow strip at a time.',
    feature: 'karanobe-photography',
    featureLabel: 'KaranObe Photography, my own studio',
    featureNote: 'I built this one to book my own weddings and engagements, so every choice had to earn its place.',
    notes: [
      { y: 0.08, h: 'One picture, full width', p: 'Lead with a single image that sums up how you see. A carousel asks people to wait for your best work.' },
      { y: 0.29, h: 'Galleries by kind of day', p: 'Mountain, beach, formal. Couples look for a wedding like the one they are planning.' },
      { y: 0.49, h: 'Couples, in their own words', p: 'What it was like to spend the day with you. The photos already show the result.' },
      { y: 0.68, h: 'Packages with a starting price', p: 'Elopement, wedding, engagement. Three numbers save a lot of back and forth.' },
      { y: 0.88, h: 'A face and a short note', p: 'You will be beside them all day. Let them meet you first.' },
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
      { q: 'You are a photographer too. Is that a conflict?', a: 'It is the reason I understand the job. Your inquiries go straight to your inbox.' },
    ],
  },
  {
    slug: 'wedding-venue-websites',
    formType: 'Venue',
    card: 'Venues',
    cardLine: 'and estates',
    title: 'Wedding Venue Website Design in Orange County | From $800',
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
      { q: 'Can you take the photos too?', a: 'I am a photographer as well, so ask. If you are in Southern California we can talk about shooting the space as part of the project.' },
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
    featureNote: 'Visits here are by appointment, so the website does the work of a shop window. Follow it down the page.',
    notes: [
      { y: 0.09, h: 'What you sell and where', p: 'Indian bridal and party wear, Corona, California. The right person knows at once.' },
      { y: 0.33, h: 'A way in for everyone', p: 'The bride, the women’s party wear, the men. Families shop together.' },
      { y: 0.52, h: 'The story of the studio', p: 'Where the pieces come from, and who will help you choose.' },
      { y: 0.67, h: 'Why come in', p: 'Handwork, styling and selection: the things a phone screen cannot show.' },
      { y: 0.88, h: 'The lookbook', p: 'Large pictures that open full screen, so the embroidery gets the attention it deserves.' },
    ],
    pagesHead: 'What a bridal site needs',
    pages: [
      { h: 'Collections', p: 'By occasion and by wearer, with photos large enough to see the fabric.' },
      { h: 'Appointments', p: 'Event date, occasion and budget, so you can have the right pieces ready.' },
      { h: 'Before you visit', p: 'What to bring, how many guests, how long custom orders take, how alterations work.' },
      { h: 'Your brides', p: 'Finished looks on real people. The most persuasive page on the site.' },
    ],
    search: ['bridal lehenga Orange County', 'bridal boutique appointment near me', 'custom sherwani California', 'Indian wedding outfits Artesia'],
    also: ['tania-madahar', 'told-beautifully'],
    faqs: [
      { q: 'Can I sell online as well as by appointment?', a: 'Yes. You can keep bridal by appointment and sell accessories or party wear online. Stores run from $1,500 to $3,000 on Shopify or a custom build.' },
      { q: 'I add new pieces every week. Can I update it myself?', a: 'Yes. A store comes with Shopify’s own editor. For a lookbook site, I can set up a simple way for you to add photos, or handle it for you under the $50 a month care plan.' },
      { q: 'Do you have experience with South Asian bridal wear?', a: 'Yes. I built the site for Prathaa Design Studio, an Indian bridal and party wear studio in Corona. I also designed one for Tania Madahar, a custom Indian bridal designer.' },
    ],
  },
];
