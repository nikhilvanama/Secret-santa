interface MyntraChristmasCardProps {
  compact?: boolean;
}

export function MyntraChristmasCard({ compact = false }: MyntraChristmasCardProps) {
  return (
    <div
      style={{
        width: '100%',
        aspectRatio: '16 / 9.6',
        borderRadius: compact ? '10px' : '14px',
        background: 'linear-gradient(135deg, #fbd2d7 0%, #f7aab6 55%, #f395a5 100%)',
        border: `${compact ? '2px' : '3px'} solid #9f1239`,
        boxShadow: '0 14px 32px rgba(159, 18, 57, 0.2)',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: compact ? '0.55rem 0.7rem' : '1rem 1.25rem',
        userSelect: 'none',
      }}
    >
      {/* Subtle Snowflake Watermark in Bottom-Right */}
      <svg
        viewBox="0 0 80 80"
        style={{
          position: 'absolute',
          right: '-10px',
          bottom: '-12px',
          width: compact ? '46px' : '74px',
          height: compact ? '46px' : '74px',
          opacity: 0.22,
          pointerEvents: 'none',
        }}
      >
        <g stroke="#ffffff" strokeWidth="3" strokeLinecap="round">
          <line x1="40" y1="8" x2="40" y2="72" />
          <line x1="8" y1="40" x2="72" y2="40" />
          <line x1="17" y1="17" x2="63" y2="63" />
          <line x1="63" y1="17" x2="17" y2="63" />
        </g>
      </svg>

      {/* Floating Mini Gift Icons */}
      <div
        style={{
          position: 'absolute',
          top: compact ? '8%' : '10%',
          left: '56%',
          fontSize: compact ? '0.7rem' : '1rem',
          transform: 'rotate(-14deg)',
        }}
      >
        🎁
      </div>
      <div
        style={{
          position: 'absolute',
          bottom: compact ? '10%' : '12%',
          right: '24%',
          fontSize: compact ? '0.65rem' : '0.9rem',
          transform: 'rotate(12deg)',
        }}
      >
        🎀
      </div>

      {/* Left: Stylized "M" Silhouette with Lit Christmas Tree & Gifts */}
      <svg
        viewBox="0 0 180 140"
        style={{
          width: '48%',
          height: '92%',
          flexShrink: 0,
        }}
      >
        <defs>
          <clipPath id={compact ? 'mClipCompact' : 'mClipFull'}>
            <path d="M 14 128 L 40 28 Q 46 12 58 26 L 90 72 L 122 26 Q 134 12 140 28 L 166 128 Q 168 136 154 136 L 130 136 L 120 80 L 90 120 L 60 80 L 50 136 L 26 136 Q 12 136 14 128 Z" />
          </clipPath>
        </defs>

        {/* Midnight Navy M Silhouette */}
        <g clipPath={`url(#${compact ? 'mClipCompact' : 'mClipFull'})`}>
          <rect x="0" y="0" width="180" height="140" fill="#132238" />
          {/* Subtle vertical stripes */}
          <path d="M 110 0 L 110 140 M 126 0 L 126 140 M 142 0 L 142 140" stroke="#1e3454" strokeWidth="2" />

          {/* Green Christmas Tree inside Left Peak */}
          <polygon points="48,22 18,118 78,118" fill="#0f766e" />
          <polygon points="48,40 24,100 72,100" fill="#115e59" />
          {/* Tree Lights */}
          <circle cx="44" cy="52" r="2.5" fill="#fde047" />
          <circle cx="56" cy="66" r="2.5" fill="#f87171" />
          <circle cx="36" cy="78" r="2.5" fill="#fde047" />
          <circle cx="52" cy="92" r="2.5" fill="#60a5fa" />
          <circle cx="40" cy="106" r="2.5" fill="#f87171" />

          {/* Glowing Fairy Bulbs inside Right Peak */}
          <path d="M 108 32 Q 132 48 156 34" fill="none" stroke="#93c5fd" strokeWidth="1.2" />
          <circle cx="116" cy="41" r="4" fill="#fde047" />
          <circle cx="132" cy="46" r="4.5" fill="#fbbf24" />
          <circle cx="148" cy="40" r="4" fill="#fde047" />

          {/* Stacked Gifts at Bottom */}
          <rect x="66" y="108" width="24" height="22" fill="#ea580c" />
          <rect x="76" y="108" width="4" height="22" fill="#fde047" />
          <rect x="92" y="102" width="26" height="28" fill="#2563eb" />
          <rect x="103" y="102" width="4" height="28" fill="#f43f5e" />
        </g>

        {/* Bright Star on Top of Left Peak */}
        <polygon
          points="48,4 51,12 60,12 53,17 55,25 48,20 41,25 43,17 36,12 45,12"
          fill="#fde047"
        />
      </svg>

      {/* Right: Merry Christmas + Myntra ₹500 */}
      <div
        style={{
          width: '50%',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 2,
        }}
      >
        <div
          className="font-display"
          style={{
            fontSize: compact ? '0.88rem' : '1.42rem',
            fontWeight: 700,
            color: '#9f1239',
            lineHeight: 1.05,
          }}
        >
          Merry
          <br />
          Christmas
        </div>
        <div
          style={{
            width: '48%',
            height: '1px',
            background: '#be123c',
            margin: compact ? '0.25rem auto' : '0.45rem auto',
            opacity: 0.55,
          }}
        />
        <div
          style={{
            fontSize: compact ? '0.38rem' : '0.56rem',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: '#881337',
            fontWeight: 600,
            lineHeight: 1.35,
          }}
        >
          Have a tree-mendously
          <br />
          jolly time together
        </div>
        <div
          style={{
            marginTop: compact ? '0.3rem' : '0.55rem',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.3rem',
            background: '#9f1239',
            color: '#fffbeb',
            padding: compact ? '0.14rem 0.48rem' : '0.24rem 0.72rem',
            borderRadius: '999px',
            fontSize: compact ? '0.56rem' : '0.78rem',
            fontWeight: 700,
            letterSpacing: '0.04em',
            boxShadow: '0 4px 10px rgba(159, 18, 57, 0.25)',
          }}
        >
          <span>Myntra</span>
          <span style={{ color: '#fde047' }}>₹500</span>
        </div>
      </div>
    </div>
  );
}
