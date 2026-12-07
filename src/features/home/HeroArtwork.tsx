export function HeroArtwork() {
  return (
    <div className="hero-art" aria-hidden="true">
      <div className="hero-grid" />
      <svg className="hero-object" viewBox="0 0 480 480" fill="none">
        <defs>
          <linearGradient
            id="orbit-stroke"
            x1="115"
            y1="80"
            x2="375"
            y2="420"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="currentColor" stopOpacity=".18" />
            <stop offset=".38" stopColor="currentColor" stopOpacity=".94" />
            <stop offset=".72" stopColor="currentColor" stopOpacity=".54" />
            <stop offset="1" stopColor="currentColor" stopOpacity=".12" />
          </linearGradient>
        </defs>
        <circle
          cx="240"
          cy="240"
          r="175"
          stroke="currentColor"
          opacity=".15"
          strokeDasharray="2 7"
        />
        <circle cx="240" cy="240" r="203" stroke="currentColor" opacity=".1" />
        <path
          d="M16 240h448M240 16v448M62 62h15m-7-7v15m333 348h15m-7-7v15"
          stroke="currentColor"
          opacity=".22"
        />
        <g transform="rotate(-35 240 240)" stroke="url(#orbit-stroke)">
          {Array.from({ length: 30 }, (_, index) => {
            const angle = (index * Math.PI) / 30
            return (
              <ellipse
                key={index}
                cx="240"
                cy="240"
                rx={24 + 135 * Math.abs(Math.cos(angle))}
                ry="174"
                transform={`rotate(${index * 6} 240 240)`}
              />
            )
          })}
        </g>
        <circle cx="240" cy="65" r="3" fill="currentColor" />
        <circle cx="415" cy="240" r="2" fill="currentColor" opacity=".65" />
        <circle cx="65" cy="240" r="2" fill="currentColor" opacity=".65" />
      </svg>
    </div>
  )
}
