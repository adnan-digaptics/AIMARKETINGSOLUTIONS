import CompareView from '@/components/compare-view';
import { PageHero } from '@/components/sections';
export const metadata = { title: 'Compare solutions' };
export default function Compare() {
  return (<><PageHero crumbs={[['Compare']]} eyebrow="The comparison desk" title="Side by *side*" text="Choose up to four listings and see where they differ." color="#4d8dff" variant="prism" /><CompareView /></>);
}
