/** Original illustration, used until the owner sends photos of the truck */
export function TruckArt({ label, className }: { label: string; className?: string }) {
  return (
    <svg viewBox="0 0 640 390" role="img" aria-label={label} className={className}>
      <ellipse cx="318" cy="352" rx="290" ry="14" fill="#261C16" opacity=".22" />
      <path d="M48 96a18 18 0 0 1 18-18H452a18 18 0 0 1 18 18V316H48Z" fill="#14683D" />
      <path d="M470 142h62c14 0 22 6 28 18l30 62c5 9 6 14 6 24v70H470Z" fill="#14683D" />
      <path d="M492 164h38c8 0 12 3 16 10l22 48h-76Z" fill="#FFF5E6" />
      <path d="M48 262H596V316H48Z" fill="#B91626" />
      <path d="M48 256H594" stroke="#C9A15B" strokeWidth="7" />
      <rect x="104" y="136" width="266" height="98" rx="4" fill="#261C16" />
      <rect x="92" y="230" width="290" height="13" rx="4" fill="#C9A15B" />
      {/* tortas on the counter */}
      {[150, 228, 306].map((x) => (
        <g key={x}>
          <path d={`M${x - 27} 212c0-24 54-24 54 0Z`} fill="#E0A450" />
          <path d={`M${x - 30} 211q7.500 9 15 0t15 0 15 0 15 0v6h-60Z`} fill="#6FB04A" />
          <rect x={x - 27} y="217" width="54" height="6" fill="#B91626" />
          <rect x={x - 27} y="222" width="54" height="8" rx="3" fill="#E0A450" />
        </g>
      ))}
      {/* awning */}
      {Array.from({ length: 8 }, (_, i) => {
        const x = 88 + i * 37.25;
        return <path key={i} d={`M${x + 5} 104H${x + 38}L${x + 37.25} 148a18.600 15 0 0 1-37.250 0Z`} fill={i % 2 ? "#FFF5E6" : "#B91626"} />;
      })}
      {/* side panel */}
      <rect x="404" y="112" width="42" height="122" rx="21" fill="#FFF5E6" />
      <path d="M425 132c-14 14-14 28 0 42 14-14 14-28 0-42Z M425 174c-14 14-14 28 0 42 14-14 14-28 0-42Z" fill="#C9A15B" />
      {/* roof lights */}
      <path d="M66 78Q160 52 258 70T452 78" fill="none" stroke="#C9A15B" strokeWidth="3" />
      {[100, 142, 184, 226, 268, 310, 352, 394, 432].map((x, i) => <circle key={x} cx={x} cy={[70, 65, 63, 66, 72, 77, 79, 79, 79][i]} r="6" fill={["#FFF5E6", "#C9A15B", "#B91626"][i % 3]} />)}
      <rect x="566" y="244" width="26" height="15" rx="6" fill="#FFF5E6" />
      <rect x="584" y="300" width="28" height="16" rx="5" fill="#261C16" />
      {[152, 516].map((x) => <g key={x}><circle cx={x} cy="316" r="38" fill="#261C16" /><circle cx={x} cy="316" r="17" fill="#C9A15B" /><circle cx={x} cy="316" r="6" fill="#261C16" /></g>)}
    </svg>
  );
}
