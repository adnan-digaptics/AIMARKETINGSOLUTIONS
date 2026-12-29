// The whole catalog as one file. Only the static build reads it.
import { getListings } from '@/lib/source';

export const dynamic = 'force-static';

export async function GET() {
  return Response.json(await getListings());
}
