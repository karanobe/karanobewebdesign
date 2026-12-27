import { site, prices, priceLine, priceNote, faqs } from '../data/site';
import { niches } from '../data/niches';
import { projects } from '../data/projects';

// Plain-text summary for AI assistants. Built from the same data as the pages, so prices can't drift.
export const GET = () =>
  new Response(
    `# ${site.name}

> Karan Oberoi designs and builds websites for wedding businesses: planners, photographers, venues and bridal studios. Based in ${site.city}, California, serving ${site.nearby.join(', ')} and the rest of Orange County, and working with clients across the United States. ${priceLine}

## Prices (US dollars)

${prices.map((p) => `### ${p.name}: ${p.price} ${p.unit}\n\n${p.summary}\n\n${p.includes.map((x) => `- ${x}`).join('\n')}`).join('\n\n')}

Website in a Day: ${priceNote.charAt(0).toLowerCase()}${priceNote.slice(1)} Websites and online stores are paid in full upfront. Hosting and care is billed monthly.

## Pages

- [Services and pricing](${site.url}/services): what each price includes
${niches.map((n) => `- [${n.h1}](${site.url}/${n.slug}): ${n.description}`).join('\n')}
- [Work](${site.url}/work): websites Karan has built
- [Contact](${site.url}/contact): free 15-minute call, reply within 24 hours

## Selected work

${projects.map((p) => `- [${p.name}](${site.url}/work/${p.slug}): ${p.line}`).join('\n')}

## Questions

${faqs.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n')}

## Contact

${site.email}
`,
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
