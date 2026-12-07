/**
 * Static SVG composition mirroring the Spatial Object's art direction —
 * used when WebGL is unavailable, and as the instant visual while the
 * 3D scene lazy-loads.
 *
 * Frameless and theme-aware: transparent background, geometry drawn with
 * the page's own CSS custom properties (var(--ink), var(--muted), …), so
 * it blends into the hero in both light and dark mode instead of reading
 * as a separate panel.
 */
export function SpatialFallback() {
  return (
    <svg
      viewBox="0 0 500 500"
      className="h-full w-full"
      role="img"
      aria-label="Abstract sculpture composition"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <radialGradient id="fb-glow" cx="50%" cy="45%" r="48%">
          <stop offset="0%" stopColor="#3987ff" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#3987ff" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* atmospheric glow */}
      <rect width="500" height="500" fill="url(#fb-glow)" />

      {/* orbital rings */}
      <g fill="none">
        <ellipse
          cx="250" cy="240" rx="185" ry="60"
          stroke="var(--ink)" strokeOpacity="0.35" strokeWidth="2.5"
          transform="rotate(-16 250 240)"
        />
        <ellipse
          cx="250" cy="240" rx="215" ry="82"
          stroke="var(--muted)" strokeOpacity="0.3" strokeWidth="1.6"
          transform="rotate(24 250 240)"
        />
        <ellipse
          cx="250" cy="240" rx="150" ry="150"
          stroke="#3987ff" strokeOpacity="0.3" strokeWidth="1"
          strokeDasharray="3 7"
        />
        {/* partial arc shell — echoes the 3D sculpture's open shell */}
        <path
          d="M 96 250 A 154 154 0 0 1 250 96"
          stroke="var(--muted)" strokeOpacity="0.45" strokeWidth="1.2"
          strokeDasharray="1 6" strokeLinecap="round"
        />
      </g>

      {/* asymmetric faceted core */}
      <g transform="translate(250 240) scale(1.04 0.92)">
        <polygon points="0,-92 80,-28 50,74 -50,74 -80,-28" fill="var(--elevated)" stroke="var(--ink)" strokeOpacity="0.5" strokeWidth="2" />
        <polygon points="0,-92 80,-28 0,-10" fill="var(--elevated)" fillOpacity="0.75" />
        <polygon points="80,-28 50,74 0,-10" fill="var(--elevated)" fillOpacity="0.9" />
        <polygon points="50,74 -50,74 0,-10" fill="var(--elevated)" fillOpacity="0.6" />
        <polygon points="-50,74 -80,-28 0,-10" fill="var(--elevated)" fillOpacity="0.85" />
        <polygon points="-80,-28 0,-92 0,-10" fill="var(--elevated)" fillOpacity="0.55" />
      </g>

      {/* glass shard + satellites */}
      <polygon points="365,130 402,176 358,188 342,152" fill="#3987ff" fillOpacity="0.1" stroke="#3987ff" strokeOpacity="0.4" />
      <circle cx="106" cy="162" r="7" fill="#3987ff" />
      <circle cx="404" cy="310" r="5" fill="var(--ink)" fillOpacity="0.7" />
      <circle cx="142" cy="332" r="9" fill="var(--ink)" fillOpacity="0.5" />

      {/* caption ticks */}
      <g stroke="var(--muted)" strokeOpacity="0.5">
        <path d="M28 28 v14 M28 28 h14" />
        <path d="M472 28 v14 M472 28 h-14" />
        <path d="M28 472 v-14 M28 472 h14" />
        <path d="M472 472 v-14 M472 472 h-14" />
      </g>
      <text x="28" y="462" fill="var(--muted)" fontFamily="ui-monospace, monospace" fontSize="11" letterSpacing="3">
        N-01 / STATIC
      </text>
    </svg>
  );
}
