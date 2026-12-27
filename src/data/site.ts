export const site = {
  url: 'https://webdesign.karanobe.com',
  name: 'Karan Oberoi Web Design',
  email: 'contact@karanobe.com',
  instagram: 'https://www.instagram.com/karanobewebdesign/',
  linkedin: 'https://www.linkedin.com/in/karanobe',
  portfolio: 'https://karanobe.com',
  city: 'Orange',
  /** cities around Orange, for the FAQ, llms.txt and structured data */
  nearby: ['Anaheim', 'Santa Ana', 'Tustin', 'Villa Park', 'Garden Grove', 'Fullerton', 'Placentia', 'Yorba Linda', 'Irvine'],
  /** where every "Book your day" button goes */
  bookingUrl: 'https://app.flowmap.com/public/VkEymRc',
  formEndpoint: 'https://submit-form.com/jBP7k8OCH',
};

export const areaServed = [
  ...[site.city, ...site.nearby].map((name) => ({ '@type': 'City', name: `${name}, CA` })),
  { '@type': 'AdministrativeArea', name: 'Orange County, California' },
  { '@type': 'State', name: 'California' },
  { '@type': 'Country', name: 'United States' },
];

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
    summary: 'You send photos and text. I design and build it.',
    includes: [
      'Designed around your photos and brand',
      'Works on phones, tablets and laptops',
      'Inquiry form',
      'Search and Google Business Profile setup',
      'Domain and security certificate',
      'Same-day changes',
    ],
    amount: 500,
    kind: 'flat',
  },
  {
    id: 'ecommerce-build',
    name: 'Online store',
    price: 'From $1,500',
    unit: 'one time',
    summary: 'Shopify or custom. Takes three to four weeks.',
    includes: [
      'Products and collections',
      'Checkout and payments',
      'Inventory and orders',
      'Works on phones, tablets and laptops',
      'Search and Google Business Profile setup',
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
    summary: 'I keep it running and make your updates.',
    includes: [
      'Hosting and monitoring',
      'Monthly updates',
      'Google Business Profile updates',
      'Monthly traffic report',
      'Speed and security checks',
      'No long-term contract',
    ],
    amount: 50,
    kind: 'monthly',
  },
];

/** One sentence with every price, for structured data and llms.txt */
export const priceLine = 'Website in a Day: $500 for up to five pages. Online stores: from $1,500. Hosting and care: $50 a month.';

/** When clients pay, shown beside the prices */
export const payNote = 'Websites are paid in full upfront. Online stores are half upfront, half at launch.';

export const priceNote = 'The price goes up after the first ten bookings.';

export const areaFaq = {
  q: 'Which areas do you work in?',
  a: `I’m in ${site.city}, CA. I work with wedding businesses in ${site.nearby.join(', ')} and the rest of Orange County, and anywhere else in the US.`,
};

export const faqs = [
  {
    q: 'How much does a website cost for a wedding business?',
    a: '$500 for up to five pages. Online stores start at $1,500. Hosting and care is $50 a month.',
  },
  {
    q: 'Can you really build a website in a day?',
    a: 'Yes, once I have your photos, logo and text. A brand new domain can take a few extra hours to work everywhere. Online stores take three to four weeks.',
  },
  {
    q: 'Will couples find my site on Google?',
    a: 'I can’t promise a ranking. Every website and online store includes setting up your pages and your Google Business Profile properly, which is the part you can control. Ongoing profile updates are part of the $50 a month plan.',
  },
  {
    q: 'I already have a site. Can you rebuild it?',
    a: 'Yes. I’ll move your content over and keep your old links working.',
  },
  {
    q: 'What if I need more than five pages, or something custom?',
    a: 'Tell me on the call and I’ll give you a price first. It’ll take longer than a day.',
  },
  {
    q: 'Do you start from a template?',
    a: 'I start from layouts I’ve built, then design around your photos, colors and fonts.',
  },
  {
    q: 'Do you make wedding websites for couples?',
    a: 'No, only for wedding businesses.',
  },
  areaFaq,
];
