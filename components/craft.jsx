export default function Craft({ className = '' }) {
  return (
    <svg viewBox="0 0 320 180" className={className} aria-hidden="true" focusable="false">
      <path d="M150 82L96 6h30l74 70zM150 98L96 174h30l74-70z" fill="#ab3307" />
      <path d="M34 84L20 50h20l34 32zM34 96l-14 34h20l34-32z" fill="#8f2a06" />
      <path d="M20 90c0-9 18-14 60-16l140-6c56 0 92 14 92 22s-36 22-92 22l-140-6c-42-2-60-7-60-16z" fill="#d63f0a" />
      <path d="M22 90h286" stroke="#fff" strokeWidth="4" strokeOpacity=".85" />
      <path d="M210 76c24-4 52 0 62 8-12 4-42 6-62 2z" fill="#0c1022" />
      <path d="M122 12l62 62h-16l-62-62zM122 168l62-62h-16l-62 62z" fill="#fff" />
      <text x="96" y="95" fontSize="17" fontWeight="900" fontStyle="italic" fill="#fff" fontFamily="Arial Black, sans-serif">AI·MKT</text>
    </svg>
  );
}
