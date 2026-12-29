'use client';
export default function Error({ reset }) {
  return (
    <section className="wrap pb-24 pt-44 text-center">
      <h1 className="h2">This page could not load</h1>
      <p className="lede mx-auto mt-5">The listings service did not answer. Please try again in a moment.</p>
      <button type="button" onClick={reset} className="btn btn-ink mt-8">Try again</button>
    </section>
  );
}
