/*
 * Light running along the red outline of the logo. The path is traced from
 * public/modcrew-*.png, so it has to be redrawn if the logo artwork changes.
 */
const OUTLINE =
  'M102 296 L181 110 H268 L278 152 L296 219 L392 131 L414 110 H513 L443 268 C432 296 452 322 482 323 H690 C720 323 736 313 750 299 C766 283 775 265 782 250 L799 209 H880 L864 243 H955 L1000 242.5 C1020 242 1033 236 1040 226 L1051 202 C1054 193 1049 189 1040 189 H808 L840 110 H1097 C1112 111 1148 119 1148 150 C1148 160 1146 167 1144 173 L1099 278 C1090 300 1100 322 1132 323 H1410 L1500 110 H1752 C1775 112 1810 120 1810 145 C1810 152 1808 160 1806 166 L1789 207 C1776 232 1750 248 1720 250 L1753 323 H2086 L2144 187 L2178 110 H2257 L2222 196 L2278 142 L2311 110 H2363 L2373 166 L2382 209 L2402 160 L2423 110 H2482';

// Glow and body, both in the logo's own red. A drawn glow is much cheaper to animate than a blur filter.
const LAYERS = [
  { stroke: '#eb1f27', width: 44, opacity: 0.28 },
  { stroke: '#eb1f27', width: 20, opacity: 1 },
];

export default function LogoTrace() {
  return (
    <svg
      viewBox="0 0 2576 512"
      fill="none"
      aria-hidden="true"
      className="logo-trace pointer-events-none absolute inset-0 h-full w-full overflow-visible"
    >
      <g transform="translate(-5 23.5)" strokeLinecap="round" strokeLinejoin="round">
        {LAYERS.map((layer) => (
          <path
            key={layer.width}
            d={OUTLINE}
            // pathLength 100 with a 50-unit dash pattern: two lights, half a lap apart.
            pathLength={100}
            strokeDasharray="14 36"
            stroke={layer.stroke}
            strokeWidth={layer.width}
            strokeOpacity={layer.opacity}
          />
        ))}
      </g>
    </svg>
  );
}
