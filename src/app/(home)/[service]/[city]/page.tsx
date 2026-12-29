import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import DetailPage from '@/components/inner/DetailPage';
import { JsonLd } from '@/components/inner/parts';
import { getCity, getLocal, getService, LOCAL_COPY } from '@/content';
import { detailSchema, pageMeta } from '@/lib/seo';

export const dynamicParams = false;
export const generateStaticParams = () => LOCAL_COPY.map((l) => ({ service: l.service, city: l.city }));

interface Props { params: Promise<{ service: string; city: string }> }

async function load(params: Props['params']) {
  const { service, city } = await params;
  return { copy: getLocal(service, city), service: getService(service), city: getCity(city) };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { copy } = await load(params);
  return copy ? pageMeta({ title: copy.title, description: copy.description, path: `/${copy.service}/${copy.city}` }) : {};
}

export default async function LocalPage({ params }: Props) {
  const { copy, service, city } = await load(params);
  if (!copy || !service || !city) notFound();
  const path = `/${copy.service}/${copy.city}`;
  const items = [
    { href: `/areas/${city.slug}`, label: `House Painters in ${city.name}` },
    { href: `/${service.slug}`, label: `${service.name} in Los Angeles` },
    ...LOCAL_COPY.filter((l) => l !== copy && (l.city === copy.city || l.service === copy.service)).slice(0, 6).map((l) => ({ href: `/${l.service}/${l.city}`, label: `${getService(l.service)?.name} in ${getCity(l.city)?.name}` })),
  ];
  return (
    <>
      <JsonLd data={detailSchema(copy, path, service.name, city.name, [[service.name, `/${service.slug}`], [city.name, path]])} />
      <DetailPage copy={copy} service={service.name} form={`${service.name} in ${city.name} page quote form`} links={{ title: `More Painting Help Near ${city.name}`, items }} />
    </>
  );
}
