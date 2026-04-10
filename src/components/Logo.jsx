/**
 * Logo SVG Component
 * Brand symbol: two overlapping rings (alianças) with a key passing through them.
 * The key has a square bit at the top and a trefoil bow at the bottom.
 * All rendered in gold stroke, transparent fill.
 */

export default function Logo({ size = 40, className = '' }) {
  const w = size
  const h = size * 1.2

  return (
    <svg
      width={w}
      height={h}
      viewBox="0 0 48 58"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Felipe Damasceno brand symbol"
    >
      {/* ── Left ring (aliança) ── */}
      <ellipse
        cx="18"
        cy="26"
        rx="10"
        ry="10"
        stroke="#c4a862"
        strokeWidth="1.6"
        fill="none"
      />

      {/* ── Right ring (aliança) ── */}
      <ellipse
        cx="30"
        cy="26"
        rx="10"
        ry="10"
        stroke="#c4a862"
        strokeWidth="1.6"
        fill="none"
      />

      {/* ── Key shaft (vertical, through both rings) ── */}
      <line
        x1="24"
        y1="4"
        x2="24"
        y2="54"
        stroke="#c4a862"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* ── Key bit (square tooth at the top) ── */}
      <rect
        x="20"
        y="4"
        width="8"
        height="7"
        rx="1"
        stroke="#c4a862"
        strokeWidth="1.5"
        fill="none"
      />

      {/* ── Horizontal key notch on shaft ── */}
      <line
        x1="24"
        y1="10"
        x2="30"
        y2="10"
        stroke="#c4a862"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <line
        x1="24"
        y1="14"
        x2="28"
        y2="14"
        stroke="#c4a862"
        strokeWidth="1.4"
        strokeLinecap="round"
      />

      {/* ── Trefoil bow at the bottom (keyhole shape) ── */}
      {/* Center circle */}
      <circle
        cx="24"
        cy="50"
        r="4"
        stroke="#c4a862"
        strokeWidth="1.4"
        fill="none"
      />
      {/* Left petal */}
      <circle
        cx="20"
        cy="47"
        r="2.5"
        stroke="#c4a862"
        strokeWidth="1.2"
        fill="none"
      />
      {/* Right petal */}
      <circle
        cx="28"
        cy="47"
        r="2.5"
        stroke="#c4a862"
        strokeWidth="1.2"
        fill="none"
      />

      {/* ── Subtle gold glow dots at ring intersections ── */}
      <circle cx="24" cy="18" r="1.2" fill="#c4a862" opacity="0.7" />
      <circle cx="24" cy="34" r="1.2" fill="#c4a862" opacity="0.7" />
    </svg>
  )
}
