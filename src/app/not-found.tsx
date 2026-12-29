import HomeChrome from '@/components/home/HomeChrome';
import { Btn } from '@/components/home/parts';

export default function NotFound() {
  return (
    <HomeChrome>
      <section className="rs-lost">
        <h1>We Could Not Find That Page</h1>
        <p>The link may be old. Start from the home page, or call us and we will point you the right way.</p>
        <Btn href="/">Back To The Home Page</Btn>
      </section>
    </HomeChrome>
  );
}
