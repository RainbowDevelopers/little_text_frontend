/*
 * Headline drawn in the style of the ModCrew logo: wide slanted lettering, a thin
 * red line weaving above and below it with dots, and the five speed bars.
 * The letters are drawn here (capitals A-Z only), so no font is needed.
 */
import { cn } from '@/lib/utils';

const RED = '#eb1f27';
const GAP = 34; // space between letters, where the red line crosses over
const TOP = -20; // height of the red line above the letters (cap height is 100)
const BOTTOM = 120;
const SPACE = 66; // extra room between words
const SLANT = 23; // degrees, as in the logo

/** width, then stroked centre lines (24 thick) and/or a filled shape. */
type Glyph = { w: number; line?: string; fill?: string };

const ring = (w: number) =>
  `M34 12H${w - 34}Q${w - 12} 12 ${w - 12} 34V66Q${w - 12} 88 ${w - 34} 88H34Q12 88 12 66V34Q12 12 34 12Z`;

const GLYPHS: Record<string, Glyph> = {
  A: { w: 140, line: 'M12 100V34Q12 12 34 12H106Q128 12 128 34V100M12 62H128' },
  B: { w: 136, line: 'M12 12H100Q120 12 120 31Q120 50 100 50H12M100 50Q124 50 124 69Q124 88 100 88H12V32' },
  C: { w: 136, line: 'M136 12H34Q12 12 12 34V66Q12 88 34 88H136' },
  D: { w: 140, line: 'M0 12H106Q128 12 128 34V66Q128 88 106 88H12V40' },
  // Split into two strokes, like the E in the logo.
  E: { w: 136, line: 'M12 32Q12 12 34 12H136M136 51H28Q12 51 12 66V70Q12 88 34 88H136' },
  F: { w: 130, line: 'M12 100V34Q12 12 34 12H130M12 55H112' },
  G: { w: 140, line: 'M140 12H34Q12 12 12 34V66Q12 88 34 88H106Q128 88 128 66V54H76' },
  H: { w: 140, line: 'M12 0V100M128 0V100M12 50H128' },
  I: { w: 26, line: 'M13 0V100' },
  J: { w: 120, line: 'M108 0V66Q108 88 86 88H34Q12 88 12 66V58' },
  K: { w: 136, line: 'M12 0V100M126 0L34 50L126 100' },
  L: { w: 122, line: 'M12 0V66Q12 88 34 88H122' },
  M: { w: 164, fill: 'M0 100V0H30L82 56L134 0H164V100H138V38L90 88H74L26 38V100Z' },
  N: { w: 140, fill: 'M0 100V0H28L114 66V0H140V100H112L26 34V100Z' },
  O: { w: 148, line: ring(148) },
  P: { w: 134, line: 'M12 100V12H100Q122 12 122 35Q122 58 100 58H12' },
  Q: { w: 148, line: `${ring(148)}M94 66L136 100` },
  R: { w: 140, line: 'M12 100V12H104Q128 12 128 33Q128 54 104 54H12M84 54L122 100' },
  S: { w: 136, line: 'M134 12H34Q12 12 12 31Q12 50 34 50H102Q124 50 124 69Q124 88 102 88H2' },
  T: { w: 130, line: 'M0 12H130M65 12V100' },
  U: { w: 140, line: 'M12 0V66Q12 88 34 88H106Q128 88 128 66V0' },
  V: { w: 144, fill: 'M0 0H30L72 72L114 0H144L86 100H58Z' },
  W: { w: 190, fill: 'M0 0H28L54 70L84 8H106L136 70L162 0H190L150 100H124L95 40L66 100H40Z' },
  X: { w: 136, line: 'M14 0L122 100M122 0L14 100' },
  Y: { w: 144, fill: 'M0 0H32L72 38L112 0H144L85 56V100H59V56Z' },
  Z: { w: 134, line: 'M4 12H118L16 88H134' },
};

function Line({ text, className }: { text: string; className?: string }) {
  let x = 0;
  const letters: (Glyph & { x: number })[] = [];
  for (const char of text.toUpperCase()) {
    if (char === ' ') x += SPACE;
    const glyph = GLYPHS[char];
    if (!glyph) continue;
    letters.push({ ...glyph, x });
    x += glyph.w + GAP;
  }
  const end = x - GAP;

  // The red line: starts beside the speed bars, then alternates over and under each letter.
  let track = `M-66 ${BOTTOM}L-22 ${TOP}`;
  const dots: [number, number][] = [[-66, BOTTOM]];
  letters.forEach((letter, i) => {
    const y = i % 2 === 0 ? TOP : BOTTOM;
    if (i > 0) track += `L${letter.x - GAP / 2 + 7} ${y}`;
    const last = i === letters.length - 1;
    track += `H${last ? end + 20 : letter.x + letter.w + GAP / 2 - 7}`;
    if (!last && letter.w > 60) dots.push([letter.x + letter.w / 2, y]);
    if (last) dots.push([end + 20, y]);
  });

  // Slanting moves the bottom left and the top right; the box has to allow for both.
  const lean = Math.tan((SLANT * Math.PI) / 180);
  const left = -76 - BOTTOM * lean;
  const width = end + 32 - TOP * lean - left;

  return (
    <svg
      viewBox={`${left} -32 ${width} 164`}
      aria-hidden="true"
      fill="none"
      className={cn('max-w-full', className)}
      style={{ width: `calc(${width} * var(--unit))` }}
    >
      <g transform={`skewX(-${SLANT})`}>
        {letters.map((letter, i) => (
          <g key={i} transform={`translate(${letter.x} 0)`}>
            {letter.line && <path d={letter.line} stroke="currentColor" strokeWidth={24} />}
            {letter.fill && <path d={letter.fill} fill="currentColor" />}
          </g>
        ))}

        {/* Five speed bars ahead of the first letter. */}
        {[36, 50, 64, 78, 92].map((y) => (
          <rect key={y} x={-52} y={y} width={38} height={8} fill={RED} />
        ))}

        <path d={track} stroke={RED} strokeWidth={3} strokeLinejoin="round" />
        {/* A light running along the line, as on the footer logo. */}
        <g className="logo-trace">
          <path d={track} pathLength={100} strokeDasharray="7 43" stroke={RED} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
        </g>
        {dots.map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={8} fill={RED} />
        ))}
      </g>
    </svg>
  );
}

/**
 * One line from tablets up. Phones get a line per word: on one line the letters
 * would only be about 10px tall there.
 */
export default function LogoLettering({ text }: { text: string }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span className="flex flex-col items-center gap-1 [--unit:min(0.46px,calc((100vw_-_2rem)/1900))] md:[--unit:calc((min(100vw,72rem)_-_4rem)/3350)]">
        <Line text={text} className="hidden md:block" />
        {text.split(' ').map((word, i) => (
          <Line key={i} text={word} className="block md:hidden" />
        ))}
      </span>
    </>
  );
}
