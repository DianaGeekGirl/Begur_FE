const cream = '#f2efe6'

/** Rounded flat-top hexagon, measured from the draft banner (884 x 776 grid). */
const hexagonPath =
  'M349.5 131Q353.3 124.5 360.8 124.5L544.2 124.5Q551.7 124.5 555.5 131L648.2 291.8Q652 298.25 648.2 304.7L555.5 465.5Q551.7 472 544.2 472L360.8 472Q353.3 472 349.5 465.5L256.8 304.7Q253 298.25 256.8 291.8Z'

/** The B monogram: a window-grid stem and two round bowls. */
function Monogram({ color, strokeWidth }: { color: string; strokeWidth: number }) {
  return (
    <g fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinejoin="miter" strokeLinecap="butt">
      <path d="M397.5 204.5H482.4A47.6 47.6 0 0 1 482.4 299.7A47.6 47.6 0 0 1 482.4 395H397.5Z" />
      <path d="M397.5 300H482.4" />
      <path d="M441 204.5V395" />
      <path d="M441 253H530" />
      <path d="M441 347H530" />
      <path d="M485 253V347" />
    </g>
  )
}

const begurLetters = [
  { letter: 'B', cx: 221, scale: 0.916 },
  { letter: 'E', cx: 327.5, scale: 0.977 },
  { letter: 'G', cx: 441.5, scale: 0.971 },
  { letter: 'U', cx: 554.5, scale: 0.95 },
  { letter: 'R', cx: 667.5, scale: 0.95 },
] as const

const coffeeLetters = [
  { letter: 'C', cx: 195.5 },
  { letter: 'O', cx: 258.5 },
  { letter: 'F', cx: 319.5 },
  { letter: 'F', cx: 376.5 },
  { letter: 'E', cx: 434.5 },
  { letter: 'E', cx: 492 },
  { letter: 'L', cx: 588 },
  { letter: 'L', cx: 643 },
  { letter: 'P', cx: 700 },
] as const

const wordmarkFont = '"Gotham Bold", sans-serif'

/** Letters sit at the draft's measured positions, so spacing matches the logo artwork. */
function Wordmark({ color }: { color: string }) {
  return (
    <g fill={color} fontFamily={wordmarkFont} textAnchor="middle">
      {begurLetters.map(({ letter, cx, scale }) => (
        <text
          key={`begur-${cx}`}
          x={cx}
          y="604.5"
          fontSize="141"
          fontWeight="700"
          stroke={color}
          strokeWidth="0.6"
          transform={`translate(${cx} 0) scale(${scale} 1) translate(${-cx} 0)`}
        >
          {letter}
        </text>
      ))}
      {coffeeLetters.map(({ letter, cx }) => (
        <text key={`coffee-${cx}`} x={cx} y="660" fontSize="49.5" fontWeight="600">
          {letter}
        </text>
      ))}
    </g>
  )
}

/** Blossom-banner lockup, cream on a dark plate. Same proportions as the draft. */
export function BannerLockup({ width = 742 }: { width?: number }) {
  return (
    <svg
      width={width}
      height={(width * 776) / 884}
      viewBox="0 0 884 776"
      role="img"
      aria-label="Begur Coffee LLP"
    >
      <path d={hexagonPath} fill="none" stroke={cream} strokeWidth="7.2" />
      <Monogram color={cream} strokeWidth={7.2} />
      <Wordmark color={cream} />
    </svg>
  )
}

/** Header lockup from the brand colour logo asset. */
export function Logo({ height = 112, lockToScreen = false }: { height?: number; lockToScreen?: boolean }) {
  const cssHeight = lockToScreen ? `calc(${height}px / var(--begur-ui, var(--begur-zoom, 1)))` : height
  return (
    <img
      src="/logo-color.png"
      alt=""
      aria-hidden="true"
      style={{ display: 'block', height: cssHeight, width: 'auto' }}
    />
  )
}
