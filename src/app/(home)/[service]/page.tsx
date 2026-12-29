import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import DetailPage from '@/components/inner/DetailPage';
import { JsonLd } from '@/components/inner/parts';
import { CITY_COPY, getService, LOCAL_COPY, SERVICE_COPY } from '@/content';
import { detailSchema, pageMeta } from '@/lib/seo';

export const dynamicParams = false;
export const generateStaticParams = () => SERVICE_COPY.map((s) => ({ service: s.slug }));

interface Props { params: Promise<{ service: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const copy = getService((await params).service);
  return copy ? pageMeta({ title: copy.title, description: copy.description, path: `/${copy.slug}` }) : {};
}

export default async function ServicePage({ params }: Props) {
  const copy = getService((await params).service);
  if (!copy) notFound();
  const local = LOCAL_COPY.filter((l) => l.service === copy.slug);
  const taken = new Set(local.map((l) => l.city));
  const start = SERVICE_COPY.indexOf(copy) * 3;
  const others = [...CITY_COPY.slice(start), ...CITY_COPY.slice(0, start)].filter((c) => !taken.has(c.slug)).slice(0, Math.max(4, 10 - local.length));
  const items = [
    ...local.map((l) => ({ href: `/${l.service}/${l.city}`, label: `${copy.name} in ${CITY_COPY.find((c) => c.slug === l.city)?.name}` })),
    ...others.map((c) => ({ href: `/areas/${c.slug}`, label: c.name })),
  ];
  return (
    <>
      <JsonLd data={detailSchema(copy, `/${copy.slug}`, copy.name, 'Los Angeles', [['Services', '/services'], [copy.name, `/${copy.slug}`]])} />
      <DetailPage copy={copy} service={copy.name} form={`${copy.name} page quote form`} links={{ title: `Where We Do ${copy.name}`, items: [...items, { href: '/areas', label: 'All Service Areas' }] }} />
    </>
  );
}
