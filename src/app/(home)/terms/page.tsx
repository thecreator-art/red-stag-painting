import { BUSINESS } from '@/components/home/content';
import { JsonLd, ShortTop } from '@/components/inner/parts';
import { EMAIL, PHONE_NUMBER } from '@/lib/constants';
import { crumbs, pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Terms And Conditions | Red Stag Painting',
  description: 'Terms for using the Red Stag Painting website. Pages describe usual practice, and your written estimate or contract sets the job.',
  path: '/terms',
});

const Out = ({ href, children }: { href: string; children: string }) => <a href={href} target="_blank" rel="noopener" aria-label={`${children} (opens in a new tab)`}>{children}</a>;

export default function TermsPage() {
  return (
    <>
      <JsonLd data={crumbs(['Terms And Conditions', '/terms'])} />
      <ShortTop title="Terms And Conditions" bg="white-front" />
      <section className="rs-text">
        <p className="rs-text__by">Updated December 28, 2026</p>
        <h2>General Information</h2>
        <p>This website explains how painting work is usually done and how we usually work. It is general information. It is not a promise about any particular house, and it is not a diagnosis of a wall, a ceiling or a coating. Your written estimate or contract sets the scope, methods, materials, schedule and price of your job. If this website and that document differ, the document controls.</p>
        <h2>Estimates</h2>
        <p>Sending a form asks for an estimate. It does not book a job until we confirm it with you. Anything we say before seeing the property depends on what you tell us and can change after the visit.</p>
        <h2>Photos</h2>
        <p>Photos described as finished homes, real projects or project photos show work by Red Stag Construction, our parent company. Other pictures illustrate a type of work and are not a specific customer&apos;s home. Colors look different on a screen than on a wall.</p>
        <h2>Reviews</h2>
        <p>Reviews are copied word for word from the Google profile of Red Stag Construction.</p>
        <h2>Rules And Local Facts</h2>
        <p>City hours, historic rules, lead and asbestos rules and license facts come from public sources on the date we checked them. Rules change. Confirm with the city, your association or the state before you act on them.</p>
        <h2>Safety</h2>
        <p>Do not scrape, sand or disturb a coating or ceiling texture that may contain lead or asbestos because of something you read here. Have it tested first.</p>
        <h2>Use Of This Website</h2>
        <p>You may read, share and link to these pages. Please do not copy the text or photos for business use without written permission. The website is provided as it is, and to the extent the law allows we are not responsible for losses that come from relying on it instead of a written estimate.</p>
        <h2>Icon Credits</h2>
        <p>Icons are <Out href="https://www.flaticon.com/uicons">UIcons by Flaticon</Out>. The animated step icons are from Flaticon: <Out href="https://www.flaticon.com/free-animated-icon/checklist_6416398">checklist</Out>, <Out href="https://www.flaticon.com/free-animated-icon/calendar_6416392">calendar</Out> and <Out href="https://www.flaticon.com/free-animated-icon/toast_13373609">toast</Out>, recolored to match our logo.</p>
        <h2>Contact</h2>
        <p>Red Stag Painting, {BUSINESS.street}, {BUSINESS.cityLine}. <a href={`mailto:${EMAIL}`}>{EMAIL}</a>, {PHONE_NUMBER}. California contractor license #{BUSINESS.license}.</p>
      </section>
    </>
  );
}
