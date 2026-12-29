import type { PhotoKey } from './photos';

export interface QA { question: string; answer: string }
export interface Block { title: string; body: string[] }

/** Copy for a service, city or service-in-city page. All three use the same layout. */
export interface DetailCopy {
  slug: string;
  /** Short name used in links and forms. */
  name: string;
  title: string;
  description: string;
  h1: string;
  checks: [string, string, string, string];
  label: string;
  lead: string;
  intro: string[];
  photo: PhotoKey;
  benefitsTitle: string;
  benefits: Block[];
  /** Text beside the second photo. */
  second?: Block & { photo: PhotoKey };
  notes: Block[];
  workTitle?: string;
  work?: PhotoKey[];
  pairs?: { before: PhotoKey; after: PhotoKey; name: string }[];
  areaTitle: string;
  faqTitle: string;
  faqs: QA[];
  closing: string;
  sources?: { label: string; url: string }[];
  hero?: PhotoKey;
}

export interface CityCopy extends DetailCopy {
  nearby: string[];
}

export interface LocalCopy extends DetailCopy {
  service: string;
  city: string;
}

export interface GuideCopy {
  slug: string;
  title: string;
  description: string;
  h1: string;
  published: string;
  updated: string;
  photo: PhotoKey;
  intro: string[];
  sections: Block[];
  faqs: QA[];
  service: string;
  sources?: { label: string; url: string }[];
}
