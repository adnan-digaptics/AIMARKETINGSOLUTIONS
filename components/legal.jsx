import Link from 'next/link';
import { PageHero } from './sections';
export default function Legal({ title, crumb, sections }) {
  return (
    <>
      <PageHero crumbs={[[crumb]]} eyebrow="Legal" title={title} text="Draft copy. Have it reviewed and tailored before launch." variant="waves" />
      <article className="mx-auto max-w-3xl px-5 py-20">
        {sections.map(([h, p]) => <section key={h} className="mb-10"><h2 className="h3">{h}</h2><p className="mt-4 text-lg leading-[1.85]">{p}</p></section>)}
        <p className="font-semibold">Questions? <Link href="/contact" className="link-u">Contact us</Link>.</p>
      </article>
    </>
  );
}
