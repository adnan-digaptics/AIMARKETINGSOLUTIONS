import Link from 'next/link';
import Craft from '@/components/craft';
export default function NotFound() {
  return (
    <section className="dark-zone grain grid min-h-svh place-items-center overflow-hidden px-5 pb-16 pt-32 text-center">
      <div><div className="mx-auto w-72"><Craft className="float w-full" /></div><h1 className="display !text-7xl">Lost in <em className="text-race">latent space</em></h1><p className="lede mx-auto mt-5">That page does not exist.</p><Link href="/explore" className="btn btn-race mt-8">Explore the marketplace</Link></div>
    </section>
  );
}
