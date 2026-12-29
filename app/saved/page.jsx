import SavedView from '@/components/saved-view';
import { PageHero } from '@/components/sections';
export const metadata = { title: 'Saved solutions', robots: { index: false } };
export default function Saved() {
  return (<><PageHero crumbs={[['Saved']]} eyebrow="Your shortlist" title="Saved for *later*" text="Kept in this browser only. No account needed." variant="orbit" /><SavedView /></>);
}
