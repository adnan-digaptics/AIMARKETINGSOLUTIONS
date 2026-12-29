import { CtaBand, Faq, PageHero } from '@/components/sections';
import { faqs } from '@/lib/data';
export const metadata = { title: 'Help & FAQ' };
export default function FaqPage() {
  return (<><PageHero crumbs={[['Help & FAQ']]} eyebrow="Help centre" title="Good *questions*" text="How discovery, saving, comparing and listing work." color="#4d8dff" variant="tiles" /><section className="mx-auto max-w-4xl px-5 py-20 sm:py-28"><Faq items={faqs} /></section><CtaBand /></>);
}
