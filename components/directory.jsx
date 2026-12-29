// Server component: only the listings on the current page are sent to the browser.
// The static build has no server, so there it hands the whole list to the browser.
import { getListings } from '@/lib/source';
import { STATIC } from '@/lib/site';
import DirectoryView from './directory-view';
import StaticDirectory from './static-directory';

export default async function Directory({ query, lock }) {
  const all = await getListings();
  return STATIC ? <StaticDirectory all={all} lock={lock} /> : <DirectoryView all={all} query={query} lock={lock} />;
}
