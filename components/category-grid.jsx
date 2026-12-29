import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { categories, tones } from '@/lib/data';
import { getListings } from '@/lib/source';
import Art from './art';
import Photo from './photo';
import { categoryPhotos, photoFor } from '@/lib/photos';

const looks = ['waves', 'orbit', 'prism', 'nodes', 'tiles'];
const spans = ['lg:col-span-6 lg:row-span-2', 'lg:col-span-3', 'lg:col-span-3', 'lg:col-span-3', 'lg:col-span-3', 'lg:col-span-4', 'lg:col-span-4', 'lg:col-span-4', 'lg:col-span-6', 'lg:col-span-6'];

export default async function CategoryGrid() {
  const listings = await getListings();
  return (
    <div data-stagger className="grid auto-rows-[240px] gap-4 sm:grid-cols-2 lg:grid-cols-12">
      {categories.map((c, i) => (
        <Link key={c.slug} href={`/categories/${c.slug}`} data-tilt className={`dark-zone group relative overflow-hidden  ${spans[i]}`}>
          <Art seed={c.slug} color={tones[c.color]} variant={looks[i % looks.length]} className="absolute inset-0 size-full" />
          <Photo id={categoryPhotos[c.slug]?.[0] || photoFor(c.slug)} width={900} className="transition-transform duration-700 group-hover:scale-110" />
          <span className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/35 to-transparent" />
          <span className="absolute right-4 top-4 grid size-11 place-items-center  bg-white/10 backdrop-blur transition-all group-hover:rotate-45 group-hover:bg-race group-hover:text-white"><ArrowUpRight size={18} /></span>
          <span className="absolute inset-x-0 bottom-0 p-6">
            <span className="text-xs font-bold text-race">{listings.filter((l) => l.category === c.slug).length} listings</span>
            <h3 className="mt-1 text-2xl font-semibold tracking-tight">{c.name}</h3>
            <span className="mt-1 block text-sm text-paper/70">{c.description}</span>
          </span>
        </Link>
      ))}
    </div>
  );
}
