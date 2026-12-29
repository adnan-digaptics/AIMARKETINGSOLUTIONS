export default function FormLayout({ heading, points, children }) {
  return (
    <section className="wrap section grid items-start gap-12 lg:grid-cols-[.8fr_1.2fr]">
      <div className="lg:sticky lg:top-28">
        <h2 data-reveal className="h3">{heading}</h2>
        <ol data-stagger className="mt-8 border-t border-ink/15">
          {points.map(([t, d], i) => <li key={t} className="flex gap-5 border-b border-ink/15 py-6"><span className="font-serif text-3xl italic text-race">{i + 1}</span><span><b className="font-display text-xl">{t}</b><span className="mt-1 block text-sm leading-relaxed text-muted">{d}</span></span></li>)}
        </ol>
      </div>
      <div>{children}</div>
    </section>
  );
}
