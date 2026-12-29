// Server-rendered word splitting. Wrap words in *asterisks* for the serif accent.
export default function Split({ as: Tag = 'h2', text, className = '', scrub = false, accent = '', ...rest }) {
  let inside = false;
  const words = text.split(' ').map((raw) => {
    const starts = raw.startsWith('*');
    if (starts) inside = true;
    const em = inside;
    if (/\*[.,!?]?$/.test(raw)) inside = false;
    return { w: raw.replaceAll('*', ''), em };
  });
  return (
    <Tag className={className} {...(scrub ? { 'data-scrub-text': true } : { 'data-split': true })} {...rest}>
      <span className="sr-only">{text.replaceAll('*', '')}</span>
      <span aria-hidden="true">
        {words.map(({ w, em }, i) => (
          <span key={i}>
            <span className="word"><span>{em ? <em className={accent}>{w}</em> : w}</span></span>{' '}
          </span>
        ))}
      </span>
    </Tag>
  );
}
