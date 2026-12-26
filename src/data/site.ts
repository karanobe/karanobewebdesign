export const site = {
  url: 'https://webdesign.karanobe.com',
  name: 'Karan Oberoi Web Design',
  email: 'contact@karanobe.com',
  phone: '(714) 455-9007',
  phoneHref: 'tel:+17144559007',
  instagram: 'https://www.instagram.com/karanobewebdesign/',
  linkedin: 'https://www.linkedin.com/in/karanobe',
  portfolio: 'https://karanobe.com',
  photography: 'https://photography.karanobe.com',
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
  min: number;
  max?: number;
  monthly?: boolean;
}

export const prices: Price[] = [
  {
    id: 'website-build',
    name: 'Website',
    price: 'From $500',
    unit: 'one time',
    summary: 'One page starts at $500. Several pages, with your packages and galleries, start at $800.',
    includes: [
      'Design fitted to your brand and photos',
      'Works on every phone, tablet and laptop',
      'Inquiry or booking form',
      'Search setup and Google Business Profile',
      'Your domain and security certificate',
      'Two rounds of revisions',
    ],
    min: 500,
  },
  {
    id: 'ecommerce-build',
    name: 'Online store',
    price: '$1,500 to $3,000',
    unit: 'one time',
    summary: 'For bridal wear, stationery, rentals and gifts. Built on Shopify or custom, priced by scope.',
    includes: [
      'Product catalog and collections',
      'Secure checkout and payments',
      'Inventory and order management',
      'Product pages built for phones',
      'Search and speed setup',
      'Two rounds of revisions',
    ],
    min: 1500,
    max: 3000,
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
    min: 50,
    monthly: true,
  },
];

export const faqs = [
  {
    q: 'How much does a website cost for a wedding business?',
    a: 'A one-page site starts at $500 and a site with several pages starts at $800. Online stores run from $1,500 to $3,000 depending on scope. Hosting and care is $50 a month.',
  },
  {
    q: 'How long does it take?',
    a: 'Most websites are designed, built and launched within two weeks. Online stores usually take three to four weeks, depending on how many products you have.',
  },
  {
    q: 'Can I split the payment?',
    a: 'Yes. Half is due when we start and half when the site launches. Hosting and care is billed monthly with no long-term contract.',
  },
  {
    q: 'Will couples find my site on Google?',
    a: 'Nobody can promise a ranking. What I can do is give Google everything it needs: fast pages, clear headings, structured data, pages written around the places and services you cover, and a complete Google Business Profile.',
  },
  {
    q: 'I already have a site. Can you rebuild it?',
    a: 'Yes. I move your content across, keep the web addresses that already bring you visitors, and rebuild the pages so they load faster and lead to an inquiry.',
  },
  {
    q: 'Do you start from a template?',
    a: 'I start from layouts I have built and tested, then design around your photos, colors and type. That is how a custom-looking site can be ready in two weeks at this price.',
  },
  {
    q: 'Do you make wedding websites for couples?',
    a: 'No. I build for the businesses couples hire: planners, photographers, venues, bridal studios, florists and other wedding vendors.',
  },
];
