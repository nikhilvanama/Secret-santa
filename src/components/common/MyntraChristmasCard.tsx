interface MyntraChristmasCardProps {
  compact?: boolean;
}

export function MyntraChristmasCard({ compact = false }: MyntraChristmasCardProps) {
  return (
    <div
      style={{
        width: '100%',
        aspectRatio: '16 / 9.6',
        borderRadius: compact ? '12px' : '18px',
        background: 'linear-gradient(135deg, #ffe4e8 0%, #fbc2cc 52%, #f6a3b3 100%)',
        border: `${compact ? '2px' : '3px'} solid #9f1239`,
        boxShadow:
          '0 18px 40px rgba(159, 18, 57, 0.24), inset 0 1px 0 rgba(255, 255, 255, 0.65)',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: compact ? '0.6rem 0.75rem' : '1.15rem 1.45rem',
        userSelect: 'none',
      }}
    >
      {/* Inner Gold Foil Hairline Frame */}
      <div
        style={{
          position: 'absolute',
          inset: compact ? '5px' : '8px',
          borderRadius: compact ? '8px' : '12px',
          border: '1px solid rgba(212, 175, 55, 0.55)',
          pointerEvents: 'none',
        }}
      />

      {/* Subtle Snow Dots & Snowflake Watermark */}
      <svg
        viewBox="0 0 80 80"
        style={{
          position: 'absolute',
          right: '-8px',
          bottom: '-10px',
          width: compact ? '48px' : '82px',
          height: compact ? '48px' : '82px',
          opacity: 0.24,
          pointerEvents: 'none',
        }}
      >
        <g stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round">
          <line x1="40" y1="8" x2="40" y2="72" />
          <line x1="8" y1="40" x2="72" y2="40" />
          <line x1="17" y1="17" x2="63" y2="63" />
          <line x1="63" y1="17" x2="17" y2="63" />
        </g>
      </svg>

      {/* Top-Right Voucher Tag */}
      {!compact && (
        <div
          style={{
            position: 'absolute',
            top: '14px',
            right: '18px',
            fontSize: '0.56rem',
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: '#9f1239',
            fontWeight: 700,
            opacity: 0.72,
          }}
        >
          E-Gift Card
        </div>
      )}

      {/* Left: Stylized "M" Silhouette with Lit Christmas Tree, Fairy Lights & Gifts */}
      <svg
        viewBox="0 0 180 140"
        style={{
          width: '48%',
          height: '92%',
          flexShrink: 0,
          filter: 'drop-shadow(0 6px 12px rgba(19, 34, 56, 0.18))',
        }}
      >
        <defs>
          <clipPath id={compact ? 'mClipCompact' : 'mClipFull'}>
            <path d="M 14 128 L 40 28 Q 46 12 58 26 L 90 72 L 122 26 Q 134 12 140 28 L 166 128 Q 168 136 154 136 L 130 136 L 120 80 L 90 120 L 60 80 L 50 136 L 26 136 Q 12 136 14 128 Z" />
          </clipPath>
          <linearGradient id="mBgGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#172b47" />
            <stop offset="100%" stopColor="#0d1829" />
          </linearGradient>
        </defs>

        <g clipPath={`url(#${compact ? 'mClipCompact' : 'mClipFull'})`}>
          <rect x="0" y="0" width="180" height="140" fill="url(#mBgGrad)" />
          <path d="M 110 0 L 110 140 M 126 0 L 126 140 M 142 0 L 142 140" stroke="#1e3a5f" strokeWidth="1.8" />

          {/* Green Christmas Tree inside Left Peak */}
          <polygon points="48,22 18,118 78,118" fill="#0f766e" />
          <polygon points="48,40 24,100 72,100" fill="#115e59" />
          <polygon points="48,58 29,88 67,88" fill="#0d9488" opacity="0.45" />
          {/* Tree Garland & Lights */}
          <path d="M 32 62 Q 48 70 64 62" fill="none" stroke="#fde047" strokeWidth="1.3" opacity="0.8" />
          <path d="M 26 88 Q 48 98 70 88" fill="none" stroke="#fde047" strokeWidth="1.3" opacity="0.8" />
          <circle cx="44" cy="52" r="2.8" fill="#fde047" />
          <circle cx="56" cy="66" r="2.8" fill="#fb7185" />
          <circle cx="36" cy="78" r="2.8" fill="#fde047" />
          <circle cx="52" cy="92" r="2.8" fill="#60a5fa" />
          <circle cx="40" cy="106" r="2.8" fill="#fb7185" />

          {/* Glowing Fairy Bulbs inside Right Peak */}
          <path d="M 106 32 Q 132 50 158 34" fill="none" stroke="#bfdbfe" strokeWidth="1.3" />
          <circle cx="116" cy="42" r="4.5" fill="#fde047" />
          <circle cx="132" cy="48" r="5" fill="#fbbf24" />
          <circle cx="148" cy="41" r="4.5" fill="#fde047" />

          {/* Stacked Gifts at Bottom */}
          <rect x="64" y="108" width="24" height="22" rx="2" fill="#f97316" />
          <rect x="74" y="108" width="4" height="22" fill="#fde047" />
          <rect x="91" y="102" width="26" height="28" rx="2" fill="#3b82f6" />
          <rect x="102" y="102" width="4" height="28" fill="#f43f5e" />
        </g>

        {/* Bright Star on Top of Left Peak */}
        <polygon
          points="48,3 51,11 60,11 53,16 55,25 48,20 41,25 43,16 36,11 45,11"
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
            fontSize: compact ? '0.92rem' : '1.52rem',
            fontWeight: 700,
            color: '#881337',
            lineHeight: 1.04,
            textShadow: '0 1px 0 rgba(255,255,255,0.55)',
          }}
        >
          Merry
          <br />
          Christmas
        </div>
        <div
          style={{
            width: '44%',
            height: '1.5px',
            background: 'linear-gradient(90deg, transparent, #9f1239, transparent)',
            margin: compact ? '0.28rem auto' : '0.48rem auto',
          }}
        />
        <div
          style={{
            fontSize: compact ? '0.4rem' : '0.58rem',
            letterSpacing: '0.13em',
            textTransform: 'uppercase',
            color: '#881337',
            fontWeight: 600,
            lineHeight: 1.38,
          }}
        >
          Have a tree-mendously
          <br />
          jolly time together
        </div>
        <div
          style={{
            marginTop: compact ? '0.32rem' : '0.62rem',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.35rem',
            background: 'linear-gradient(135deg, #9f1239 0%, #7f1d1d 100%)',
            border: '1px solid #f3cf72',
            color: '#fffbeb',
            padding: compact ? '0.16rem 0.54rem' : '0.3rem 0.88rem',
            borderRadius: '999px',
            fontSize: compact ? '0.58rem' : '0.84rem',
            fontWeight: 700,
            letterSpacing: '0.04em',
            boxShadow: '0 6px 14px rgba(159, 18, 57, 0.28)',
          }}
        >
          <span>Myntra</span>
          <span style={{ color: '#fde047' }}>• ₹500</span>
        </div>
      </div>
    </div>
  );
}
