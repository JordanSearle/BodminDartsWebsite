/** Where ridges start and how many 400-unit waves they have: enough to cover an 8K-wide screen. */
const RIDGE_START = -9600
const WAVES = 40

/** A rolling ridge running past both edges of the screen and straight down to the bottom. */
const ridge = (y: number, height: number, offset = 0) => {
  const start = RIDGE_START + offset

  return `M${start} ${y}q200 ${-height * 2} 400 0${'t400 0'.repeat(WAVES - 1)}V760H${start}z`
}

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
    <path fill="#d99a92" d={ridge(540, 36)} />
    <path fill="#b0759a" d={ridge(595, 30, -180)} />

    <path fill="url(#beacon-hill)" d="M250 720q180-50 300-150 90-70 150-72 80 0 170 80 130 110 330 130v12z" />
    <path fill="#43264f" d="M700 498q80 0 170 80 130 110 330 130v12H830q-20-60-90-100 30-30-40-110z" />

    <path fill="#e9dfe6" d="M684 500l8-196 10-22v218z" />
    <path fill="#7c6883" d="M702 282l10 22 8 196h-18z" />
    <path fill="#cfc0cf" d="M672 478h30v26h-32z" />
    <path fill="#67536f" d="M702 478h30l2 26h-32z" />

    <path className="fill-night" d={ridge(672, 12, -90)} />
  </svg>
)

export default Landscape
