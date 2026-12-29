import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ServiceStrip from '@/components/home/ServiceStrip';
import DetailPage from '@/components/inner/DetailPage';
import { JsonLd } from '@/components/inner/parts';
import { CITY_COPY, getCity, getService, LOCAL_COPY } from '@/content';
import { detailSchema, pageMeta } from '@/lib/seo';

export const dynamicParams = false;
export const generateStaticParams = () => CITY_COPY.map((c) => ({ city: c.slug }));

interface Props { params: Promise<{ city: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const copy = getCity((await params).city);
  return copy ? pageMeta({ title: copy.title, description: copy.description, path: `/areas/${copy.slug}` }) : {};
}

export default async function CityPage({ params }: Props) {
  const copy = getCity((await params).city);
  if (!copy) notFound();
  const items = [
    ...LOCAL_COPY.filter((l) => l.city === copy.slug).map((l) => ({ href: `/${l.service}/${l.city}`, label: `${getService(l.service)?.name} in ${copy.name}` })),
    ...copy.nearby.map((slug) => ({ href: `/areas/${slug}`, label: getCity(slug)?.name ?? slug })),
    { href: '/areas', label: 'All Service Areas' },
  ];
  return (
    <>
      <JsonLd data={detailSchema(copy, `/areas/${copy.slug}`, 'House Painting', copy.name, [['Service Areas', '/areas'], [copy.name, `/areas/${copy.slug}`]])} />
      <DetailPage copy={copy} service="House painting" form={`${copy.name} page quote form`} links={{ title: `Painters Near ${copy.name}`, items }} strip={<ServiceStrip />} />
    </>
  );
}
