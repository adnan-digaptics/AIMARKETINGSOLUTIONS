import '@fontsource-variable/manrope';
import './globals.css';
import Header from '@/components/header';
import Footer from '@/components/footer';
import Motion from '@/components/motion';
import CompareDock from '@/components/compare-dock';
import Effects from '@/components/effects';
import FlightPath from '@/components/flight-path';
import '@fontsource-variable/archivo/wdth.css';
import '@fontsource-variable/archivo/wdth-italic.css';

const site = process.env.SITE_URL || 'https://aisolutionsmarket.com';
// Pages refresh from the data source every five minutes.
export const revalidate = 300;

export const metadata = {
  metadataBase: new URL(site),
  title: { default: 'AI Solutions Market | Discover AI tools, agents and experts', template: '%s | AI Solutions Market' },
  description: 'Discover, compare and shortlist AI tools, agents, agencies and experts for your business.',
};
export const viewport = { themeColor: '#0c1022' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <a href="#main" className="sr-only z-[60]  bg-race px-5 py-3 text-sm font-bold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <CompareDock />
        <Motion />
        <Effects />
        <FlightPath />
      </body>
    </html>
  );
}
