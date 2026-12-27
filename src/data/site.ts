export const site = {
  url: 'https://webdesign.karanobe.com',
  name: 'Karan Oberoi Web Design',
  email: 'contact@karanobe.com',
  instagram: 'https://www.instagram.com/karanobewebdesign/',
  linkedin: 'https://www.linkedin.com/in/karanobe',
  portfolio: 'https://karanobe.com',
  formEndpoint: 'https://submit-form.com/jBP7k8OCH',
};

export const nav = [
  { href: '/work', label: 'Work' },
  { href: '/services', label: 'Services and pricing' },
  { href: '/about', label: 'About' },
];

export interface Price {
  id: string;
  name: string;
  price: string;
  unit: string;
  summary: string;
  includes: string[];
  amount: number;
  /** fixed price, a starting price, or a monthly price */
  kind: 'flat' | 'from' | 'monthly';
}

export const prices: Price[] = [
  {
    id: 'website-build',
    name: 'Website in a Day',
    price: '$500',
    unit: 'for up to five pages',
    summary: 'You send your photos and words. I design it, build it and put it live in one day.',
    includes: [
      'Up to five pages, designed around your brand',
      'Works on every phone, tablet and laptop',
      'An inquiry form that asks for the date',
      'Search setup and Google Business Profile',
      'Your domain and security certificate',
      'Your changes, made the same day',
    ],
    amount: 500,
    kind: 'flat',
  },
  {
    id: 'ecommerce-build',
    name: 'Online store',
    price: 'From $1,500',
    unit: 'one time',
    summary: 'For bridal wear, stationery, rentals and gifts. Built on Shopify or custom, in three to four weeks.',
    includes: [
      'Product catalog and collections',
      'Secure checkout and payments',
      'Inventory and order management',
      'Product pages built for phones',
      'Search and speed setup',
      'Two rounds of revisions',
    ],
    amount: 1500,
    kind: 'from',
  },
  {
    id: 'hosting-care',
    name: 'Hosting and care',
    price: '$50',
    unit: 'a month',
    summary: 'I keep the site running and up to date, so you can stay with your couples.',
    includes: [
      'Hosting and uptime monitoring',
      'Monthly content updates',
      'Google Business Profile upkeep',
      'Monthly analytics report',
      'Speed and security checks',
      'No long-term contract',
    ],
    amount: 50,
    kind: 'monthly',
  },
];

/** One sentence with every price, for structured data and llms.txt */
export const priceLine = 'Website in a Day: $500 for up to five pages. Online stores: from $1,500. Hosting and care: $50 a month.';

export const priceNote = '$500 is the price for the first ten websites. After that, it goes up.';

export const faqs = [
  {
    q: 'How much does a website cost for a wedding business?',
    a: 'Website in a Day is $500 for up to five pages. Online stores start at $1,500. Hosting and care is $50 a month.',
  },
  {
    q: 'Can you really build a website in a day?',
    a: 'Yes, because the preparation happens first. We agree the pages on a call and you send your photos, logo and words. Once I have everything we pick the day, and the site goes live by the end of it. A brand new domain can take a few more hours to show up everywhere. Online stores take three to four weeks.',
  },
  {
    q: 'Can I split the payment?',
    a: 'Yes. Half books your day and half is due when the site goes live. Hosting and care is billed monthly with no long-term contract.',
  },
  {
    q: 'Will couples find my site on Google?',
    a: 'Nobody can promise a ranking. What I can do is give Google everything it needs: fast pages, clear headings, structured data, pages written around the places and services you cover, and a complete Google Business Profile.',
  },
  {
    q: 'I already have a site. Can you rebuild it?',
    a: 'Yes. If it fits in five pages, it fits in a day. I move your content across, keep the web addresses that already bring you visitors, and rebuild the pages so they load faster and lead to an inquiry.',
  },
  {
    q: 'What if I need more than five pages, or something custom?',
    a: 'Tell me on the call and I will give you a price before you commit to anything. Some sites in my portfolio have features made just for them, like the cloth picker on Prathaa Design Studio. That kind of work takes longer than a day.',
  },
  {
    q: 'Do you start from a template?',
    a: 'I start from layouts I have built and tested, then design around your photos, colors and type. That is how your site can be ready in a day at this price.',
  },
  {
    q: 'Will it stay at $500?',
    a: 'For the first ten websites, yes. After that the price goes up. If you have already booked your day, yours stays the same.',
  },
  {
    q: 'Do you make wedding websites for couples?',
    a: 'No. I build for the businesses couples hire: planners, photographers, venues, bridal studios, florists and other wedding vendors.',
  },
];
