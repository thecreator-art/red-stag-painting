import { EMAIL, HAS_WEB3FORMS, WEB3FORMS_ACCESS_KEY } from '@/lib/constants';

const KEY = 'rs-visit';

interface Visit {
  landing: string;
  referrer: string;
  tags: Record<string, string>;
  pages: string[];
}

const TAGS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'gbraid', 'wbraid', 'fbclid', 'msclkid'];

function readVisit(): Visit | null {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) ?? 'null');
  } catch {
    return null;
  }
}

/** Remembers how the visitor arrived and which pages they opened, for the lead email only. */
export function recordPage(path: string) {
  const params = new URLSearchParams(window.location.search);
  const visit = readVisit() ?? { landing: path, referrer: document.referrer, tags: {}, pages: [] };
  for (const tag of TAGS) {
    const value = params.get(tag);
    if (value) visit.tags[tag] = value;
  }
  if (visit.pages[visit.pages.length - 1] !== path) visit.pages = [...visit.pages, path].slice(-20);
  try {
    sessionStorage.setItem(KEY, JSON.stringify(visit));
  } catch {
    // Private browsing can block storage. The form still works without it.
  }
}

function leadSource(visit: Visit | null): string {
  const tags = visit?.tags ?? {};
  if (tags.gclid || tags.gbraid || tags.wbraid) return 'Google Ads';
  if (tags.utm_source) return tags.utm_campaign ? `${tags.utm_source} / ${tags.utm_campaign}` : tags.utm_source;
  if (tags.fbclid) return 'Facebook or Instagram';
  if (!visit?.referrer) return 'Direct';
  try {
    const host = new URL(visit.referrer).hostname.replace(/^www\./, '');
    if (host === window.location.hostname.replace(/^www\./, '')) return 'Direct';
    return host.startsWith('google.') ? 'Google search' : host;
  } catch {
    return 'Direct';
  }
}

export interface LeadFields {
  name: string;
  phone: string;
  email?: string;
  zip: string;
  service: string;
  preferredDay: string;
}

export async function sendLead(fields: LeadFields, form: string): Promise<'sent' | 'email'> {
  if (!HAS_WEB3FORMS) {
    const body = [`Name: ${fields.name}`, `Phone: ${fields.phone}`, `Email: ${fields.email ?? ''}`, `ZIP: ${fields.zip}`, `Service: ${fields.service}`, `Preferred day: ${fields.preferredDay}`].join('\n');
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Painting estimate request')}&body=${encodeURIComponent(body)}`;
    return 'email';
  }
  const visit = readVisit();
  const source = leadSource(visit);
  const response = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: WEB3FORMS_ACCESS_KEY,
      subject: `New Lead: Red Stag Painting (${source})`,
      from_name: 'Vaultio',
      name: fields.name,
      phone: fields.phone,
      ...(fields.email ? { email: fields.email } : {}),
      zip: fields.zip,
      service: fields.service,
      preferred_day: fields.preferredDay || 'Not given',
      lead_source: source,
      landing_page: visit?.landing ?? window.location.pathname,
      referrer: visit?.referrer || 'None',
      campaign_tags: Object.entries(visit?.tags ?? {}).map(([k, v]) => `${k}=${v}`).join(', ') || 'None',
      pages_viewed: visit?.pages.join(' > ') ?? window.location.pathname,
      form_used: form,
      device: window.matchMedia('(max-width: 820px)').matches ? 'Phone or small tablet' : 'Computer',
      botcheck: '',
    }),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok || data.success === false) throw new Error(data.message || 'Request failed');
  return 'sent';
}
