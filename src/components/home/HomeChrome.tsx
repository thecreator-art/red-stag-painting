import { Montserrat, Poppins, Roboto } from 'next/font/google';
import ExitQuote from './ExitQuote';
import HomeFooter from './HomeFooter';
import HomeHeader from './HomeHeader';
import './home.css';

const poppins = Poppins({ subsets: ['latin'], weight: ['600', '700', '800'], variable: '--rs-poppins', display: 'swap' });
const roboto = Roboto({ subsets: ['latin'], variable: '--rs-roboto', display: 'swap', preload: false });
const montserrat = Montserrat({ subsets: ['latin'], weight: '600', style: 'italic', variable: '--rs-montserrat', display: 'swap', preload: false });

/** Header, footer, fonts and styles of the new design. */
export default function HomeChrome({ children }: { children: React.ReactNode }) {
  return (
    <div className={`rs ${poppins.variable} ${roboto.variable} ${montserrat.variable}`}>
      <HomeHeader />
      <main id="main">{children}</main>
      <HomeFooter />
      <ExitQuote />
    </div>
  );
}
