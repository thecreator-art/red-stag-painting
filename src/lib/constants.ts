function normalizeUrl(value: string | undefined, fallback: string): string {
  const trimmed = value?.trim();
  if (!trimmed) return fallback;
  return trimmed.startsWith('http') ? trimmed : `https://${trimmed}`;
}

export const PHONE_NUMBER = '(323) 922-4235';
export const PHONE_HREF = 'tel:+13239224235';
export const EMAIL = 'support@redstagcc.com';
export const SITE_URL = normalizeUrl(
  process.env.NEXT_PUBLIC_SITE_URL ?? process.env.VERCEL_PROJECT_PRODUCTION_URL,
  'https://www.redstagpainters.com'
);
export const FOUNDING_YEAR = '2011';
export const OWNER_NAME = 'Israel Aquino';
export const WEB3FORMS_ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim() ?? '';
export const HAS_WEB3FORMS = Boolean(WEB3FORMS_ACCESS_KEY);
export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() ?? '';

/** Shown in the sitemap. Change it when the page text changes. */
export const LAST_EDIT = '2026-12-28';
