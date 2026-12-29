// Read-only: lets the saved and compare views look up listings without shipping the whole catalog.
import { getListings } from '@/lib/source';
import { lookup } from '@/lib/suggest';

export async function GET(request) {
  return Response.json(lookup(await getListings(), new URL(request.url).search));
}
