import { photoUrl } from '@/lib/photos';

// Decorative photo that fills its positioned parent.
export default function Photo({ id, width = 800, eager = false, className = '' }) {
  return <img src={photoUrl(id, width)} alt="" loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} decoding="async" referrerPolicy="no-referrer" className={`absolute inset-0 size-full object-cover ${className}`} />;
}
