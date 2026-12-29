import { BUSINESS, HOME_FAQS, PROFILES } from '@/components/home/content';
import { CITY_COPY, GUIDES, LOCAL_COPY, SERVICE_COPY } from '@/content';
import { FAQS } from '@/content/general';
import { EMAIL, FOUNDING_YEAR, OWNER_NAME, PHONE_NUMBER, SITE_URL } from '@/lib/constants';

const link = (label: string, path: string, note?: string) => `- [${label}](${SITE_URL}${path})${note ? `: ${note}` : ''}`;

const HEAD = `# Red Stag Painting

> House painters in Los Angeles, California. Interior and exterior painting, cabinets, stucco, ceilings, drywall repair, wallpaper removal and deck staining. Red Stag Painting is the painting side of Red Stag Construction, owned by ${OWNER_NAME} since ${FOUNDING_YEAR}.

## Business Facts

- Phone: ${PHONE_NUMBER}
- Email: [${EMAIL}](mailto:${EMAIL})
- Office: ${BUSINESS.street}, ${BUSINESS.cityLine}
- Hours: Monday to Saturday, 8 AM to 6 PM. Closed Sunday
- License: [California contractor license #${BUSINESS.license}](${BUSINESS.licenseUrl}), first issued August 2011, with a $25,000 bond and workers' compensation on file
- Reviews: 5.0 stars on [Google](${BUSINESS.google}), on the Red Stag Construction profile
- Estimates: free, on site and in writing. Prices are given after a visit and are not published on the site`;

const PAGES = `## Main Pages

${[['House painting services', '/services'], ['Service areas', '/areas'], ['About Red Stag Painting', '/about'], ['Before and after photos', '/our-work'], ['Customer reviews', '/reviews'], ['Painting questions and answers', '/faq'], ['Free estimate', '/contact'], ['Painting guides', '/blog']].map(([l, p]) => link(l, p)).join('\n')}`;

export function llms() {
  return [
    HEAD,
    PAGES,
    `## Services\n\n${SERVICE_COPY.map((s) => link(s.name, `/${s.slug}`, s.description)).join('\n')}`,
    `## Cities And Neighborhoods\n\n${CITY_COPY.map((c) => link(`House painters in ${c.name}`, `/areas/${c.slug}`)).join('\n')}`,
    `## Services By City\n\n${LOCAL_COPY.map((l) => link(l.name, `/${l.service}/${l.city}`)).join('\n')}`,
    `## Guides\n\n${GUIDES.map((g) => link(g.h1, `/blog/${g.slug}`, g.description)).join('\n')}`,
    `## Profiles\n\n${PROFILES.map((p) => `- [Red Stag Construction on ${p.label}](${p.url})`).join('\n')}\n- [Red Stag Construction, parent company](https://redstagcc.com/)`,
  ].join('\n\n') + '\n';
}

/** The same list with the questions and answers of every service, city and guide. */
export function llmsFull() {
  const qa = (list: { question: string; answer: string }[]) => list.map((f) => `**${f.question}**\n${f.answer}`).join('\n\n');
  return [
    HEAD,
    PAGES,
    `## Common Questions\n\n${qa([...HOME_FAQS, ...FAQS])}`,
    '## Services',
    ...SERVICE_COPY.map((s) => `### [${s.name}](${SITE_URL}/${s.slug})\n\n${s.intro.join(' ')}\n\n${qa(s.faqs)}`),
    '## Cities And Neighborhoods',
    ...CITY_COPY.map((c) => `### [House painters in ${c.name}](${SITE_URL}/areas/${c.slug})\n\n${c.intro.join(' ')}\n\n${qa(c.faqs)}`),
    '## Services By City',
    ...LOCAL_COPY.map((l) => `### [${l.name}](${SITE_URL}/${l.service}/${l.city})\n\n${l.intro.join(' ')}\n\n${qa(l.faqs)}`),
    '## Guides',
    ...GUIDES.map((g) => `### [${g.h1}](${SITE_URL}/blog/${g.slug})\n\n${g.intro.join(' ')}\n\n${qa(g.faqs)}`),
    `Areas covered: ${CITY_COPY.map((c) => c.name).join(', ')}.`,
  ].join('\n\n') + '\n';
}
