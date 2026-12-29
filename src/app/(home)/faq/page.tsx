import Faq from '@/components/home/Faq';
import ScrollFx from '@/components/home/ScrollFx';
import { Closing, JsonLd, ShortTop } from '@/components/inner/parts';
import { FAQS } from '@/content/general';
import { generateFAQSchema } from '@/lib/schema';
import { crumbs, pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'House Painting FAQ Los Angeles | Red Stag Painting',
  description: 'Answers about painting estimates, deposits, contracts, HOA approval, lead paint and work hours for Los Angeles homeowners.',
  path: '/faq',
});

export default function FaqPage() {
  return (
    <>
      <JsonLd data={[generateFAQSchema(FAQS), crumbs(['FAQ', '/faq'])]} />
      <ShortTop title="House Painting Questions And Answers" bg="courtyard" />
      <section className="rs-faq rs-faq--page">
        <h2 className="sr-only">Common Questions</h2>
        <Faq items={FAQS} />
      </section>
      <Closing title="Have A Different Question? Ask Us" bg="white-front" />
      <ScrollFx />
    </>
  );
}
