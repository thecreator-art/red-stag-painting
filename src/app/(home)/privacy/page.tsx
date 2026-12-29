import { BUSINESS } from '@/components/home/content';
import { JsonLd, ShortTop } from '@/components/inner/parts';
import { EMAIL, PHONE_NUMBER } from '@/lib/constants';
import { crumbs, pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Privacy Policy | Red Stag Painting',
  description: 'What Red Stag Painting collects through this website, how estimate requests are delivered, and how to ask for your details to be removed.',
  path: '/privacy',
});

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={crumbs(['Privacy Policy', '/privacy'])} />
      <ShortTop title="Privacy Policy" bg="white-front" />
      <section className="rs-text">
        <p className="rs-text__by">Updated December 28, 2026</p>
        <h2>What You Send Us</h2>
        <p>An estimate request contains what you type or pick: your name, phone number, ZIP code, the service, the day you prefer, and your email if you give one. The pop-up form also sends the room count or size you choose. We use this to call you back, prepare an estimate and plan the work. We do not sell it.</p>
        <h2>How The Form Works</h2>
        <p>Requests are delivered to our inbox by Web3Forms, a form service. The form adds a few details so we know how people find us: the page you sent it from, the first page you opened, the site that sent you here, campaign tags and ad click numbers in the link, the pages you looked at, and whether you used a phone or a computer. Those details stay in your own browser until you send a form.</p>
        <h2>Analytics</h2>
        <p>We may use Google Analytics 4 to count visits, see which pages are read, and record form requests and taps on our phone number. It may set cookies. It does not tell us your name. You can block it in your browser settings or with Google&apos;s opt-out add-on.</p>
        <h2>Saved In Your Browser</h2>
        <p>We keep a small note in your browser that you have already seen our quote pop-up, so it does not appear again. Clearing your browser data removes it.</p>
        <h2>Maps And Outside Links</h2>
        <p>Some pages show a Google map. Google may receive your IP address when it loads. Links to Google, Yelp, Facebook, Instagram and city websites follow those companies&apos; own policies.</p>
        <h2>Who Sees Your Details</h2>
        <p>Our own staff, the services that run this website, its forms, email and analytics, the agency that manages the website for us, and anyone the law requires us to share them with.</p>
        <h2>Your Choices</h2>
        <p>Ask us what we have about you, ask us to correct it, or ask us to delete it. California residents may have rights under the California Consumer Privacy Act. Write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a> or call {PHONE_NUMBER}.</p>
        <h2>Contact</h2>
        <p>Red Stag Painting, {BUSINESS.street}, {BUSINESS.cityLine}.</p>
      </section>
    </>
  );
}
