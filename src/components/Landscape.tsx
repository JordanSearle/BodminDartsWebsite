/** Rolling waves, each 400 wide. They start on the way up and, for an odd count, end on the way down. */
const waves = (height: number, count: number) =>
  `q200 ${-height * 2} 400 0${'t400 0'.repeat(count - 1)}`

/** Where the hills meet the ground: just below its surface, so that the join is hidden. */
const FOOT = 690

/** A range of hills that slopes down into the ground at both ends. */
const hills = (y: number, height: number, start: number) => {
  const drop = FOOT - y

  return [
    `M${start - 400} 760V${FOOT}`,
    `c200 0 300 ${height - drop} 400 ${-drop}`,
    waves(height, 9),
    `c100 ${height} 200 ${drop} 400 ${drop}`,
    'V760z',
  ].join('')
}

/** The ground, which carries on past both edges of any screen. */
const GROUND = `M-100000 672H-9690${waves(12, 40)}H100000V760H-100000z`

/** The Beacon and its monument. Decorative: fills the bottom of its (relative) parent. */
const Landscape = ({ className }: { className: string }) => (
  <svg
    viewBox="0 0 1200 720"
    aria-hidden="true"
    className={`absolute bottom-0 left-1/2 max-w-none -translate-x-1/2 overflow-visible lg:left-[64%] ${className}`}
  >
    <defs>
      <linearGradient id="beacon-hill" x1="0" x2="1">
        <stop stopColor="#8f5b9c" />
        <stop offset="1" stopColor="#5a3468" />
      </linearGradient>
    </defs>

    <circle cx="470" cy="470" r="74" className="fill-sun" />
    <path fill="#d99a92" d={hills(540, 36, -1600)} />
    <path fill="#b0759a" d={hills(595, 30, -1780)} />

    <path fill="url(#beacon-hill)" d="M250 720q180-50 300-150 90-70 150-72 80 0 170 80 130 110 330 130v12z" />
    <path fill="#43264f" d="M700 498q80 0 170 80 130 110 330 130v12H830q-20-60-90-100 30-30-40-110z" />

    <path fill="#e9dfe6" d="M684 500l8-196 10-22v218z" />
    <path fill="#7c6883" d="M702 282l10 22 8 196h-18z" />
    <path fill="#cfc0cf" d="M672 478h30v26h-32z" />
    <path fill="#67536f" d="M702 478h30l2 26h-32z" />

    <path className="fill-night" d={GROUND} />
  </svg>
)

export default Landscape
