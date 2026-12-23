import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface GreetingStageProps {
  onContinue: () => void;
}

export function GreetingStage({ onContinue }: GreetingStageProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16, scale: 0.97 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="ui-interactive"
      style={{
        maxWidth: '560px',
        width: '100%',
        textAlign: 'center',
        position: 'relative',
        padding: '1rem 0.5rem',
      }}
    >
      {/* Hero Title Block with Santa Hat & Golden Swoosh */}
      <div
        style={{
          position: 'relative',
          display: 'inline-block',
          marginBottom: '0.6rem',
        }}
      >
        {/* Animated Golden Sparkle Swoosh SVG */}
        <motion.svg
          viewBox="0 0 360 190"
          fill="none"
          initial={{ opacity: 0, pathLength: 0 }}
          animate={{ opacity: 1, pathLength: 1 }}
          transition={{ duration: 1.4, delay: 0.3, ease: 'easeOut' }}
          style={{
            position: 'absolute',
            inset: '-18px -28px',
            width: 'calc(100% + 56px)',
            height: 'calc(100% + 36px)',
            pointerEvents: 'none',
            overflow: 'visible',
          }}
        >
          <defs>
            <linearGradient id="swooshGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#d97706" stopOpacity="0.95" />
              <stop offset="50%" stopColor="#b45309" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#9f1239" stopOpacity="0.15" />
            </linearGradient>
          </defs>
          {/* Upper right arch */}
          <motion.path
            d="M 125 24 Q 235 -8 295 36"
            stroke="url(#swooshGold)"
            strokeWidth="2.5"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.35 }}
          />
          {/* Lower left swoop */}
          <motion.path
            d="M 48 118 Q 52 162 118 168"
            stroke="url(#swooshGold)"
            strokeWidth="2"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.85 }}
            transition={{ duration: 1.1, delay: 0.5 }}
          />
          {/* 4-point Sparkle Star */}
          <motion.path
            d="M 322 14 L 325 24 L 335 27 L 325 30 L 322 40 L 319 30 L 309 27 L 319 24 Z"
            fill="#d97706"
            animate={{ scale: [0.85, 1.2, 0.85], opacity: [0.75, 1, 0.75] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '322px 27px' }}
          />
        </motion.svg>

        {/* Santa Hat Perched on the "S" */}
        <motion.svg
          viewBox="0 0 110 90"
          initial={{ opacity: 0, rotate: -22, y: -10 }}
          animate={{ opacity: 1, rotate: -14, y: [0, -2, 0] }}
          transition={{
            opacity: { duration: 0.6, delay: 0.2 },
            rotate: { duration: 0.6, delay: 0.2 },
            y: { duration: 3.2, repeat: Infinity, ease: 'easeInOut' },
          }}
          style={{
            position: 'absolute',
            top: '-24px',
            left: '-14px',
            width: '64px',
            height: '52px',
            pointerEvents: 'none',
            filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.38))',
            zIndex: 5,
          }}
        >
          <defs>
            <linearGradient id="hatRed" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#d91e36" />
              <stop offset="65%" stopColor="#991122" />
              <stop offset="100%" stopColor="#5c0712" />
            </linearGradient>
          </defs>
          {/* Red Hat Crown */}
          <path
            d="M 28 56 C 32 22, 64 10, 88 22 C 74 24, 62 32, 76 58 Z"
            fill="url(#hatRed)"
          />
          {/* Tail to Pom-Pom */}
          <path
            d="M 28 52 C 16 48, 12 36, 18 28 C 24 22, 34 26, 40 36"
            fill="url(#hatRed)"
          />
          {/* Fluffy White Fur Brim */}
          <rect x="24" y="52" width="58" height="15" rx="7.5" fill="#f8fafc" />
          <circle cx="29" cy="59" r="7" fill="#f1f5f9" />
          <circle cx="77" cy="59" r="7" fill="#e2e8f0" />
          {/* White Pom-Pom */}
          <circle cx="15" cy="34" r="9.5" fill="#ffffff" />
        </motion.svg>

        {/* Metallic Gold "Secret Santa" Typography */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.15 }}
        >
          <h1
            className="font-display gold-metallic-text"
            style={{
              fontSize: 'clamp(2.4rem, 6vw, 3.6rem)',
              fontWeight: 400,
              lineHeight: 0.98,
              letterSpacing: '0.01em',
              margin: 0,
            }}
          >
            <span style={{ display: 'block', paddingRight: '1.1rem' }}>Secret</span>
            <span
              style={{
                display: 'block',
                paddingLeft: '1.6rem',
                fontStyle: 'italic',
              }}
            >
              Santa
            </span>
          </h1>
        </motion.div>
      </div>

      {/* Subtitle with Thin Gold Dividers */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.38, duration: 0.6 }}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.9rem',
          marginBottom: '1.15rem',
        }}
      >
        <span
          style={{
            height: '1px',
            width: 'clamp(32px, 8vw, 68px)',
            background: 'linear-gradient(90deg, transparent, #9f1239)',
          }}
        />
        <span
          className="font-display"
          style={{
            fontStyle: 'italic',
            fontSize: 'clamp(0.95rem, 2.2vw, 1.15rem)',
            color: '#7f1d1d',
            fontWeight: 400,
            letterSpacing: '0.03em',
            textShadow: '0 1px 10px rgba(255,255,255,0.85)',
          }}
        >
          Christmas Gift Reveal
        </span>
        <span
          style={{
            height: '1px',
            width: 'clamp(32px, 8vw, 68px)',
            background: 'linear-gradient(90deg, #9f1239, transparent)',
          }}
        />
      </motion.div>

      {/* Warm Copy */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        style={{
          fontSize: 'clamp(0.95rem, 2.4vw, 1.06rem)',
          lineHeight: 1.65,
          color: '#1e293b',
          fontWeight: 500,
          maxWidth: '370px',
          margin: '0 auto 1.85rem',
          textShadow: '0 1px 12px rgba(255,255,255,0.9)',
        }}
      >
        A little mystery, a lot of joy!
        <br />
        Let&apos;s see what your Secret Santa
        <br />
        has picked for you... 🎁
      </motion.p>

      {/* Glossy Crimson & Gold Pill CTA */}
      <motion.button
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.62, duration: 0.5 }}
        onClick={onContinue}
        className="btn-crimson-gold"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.65rem',
        }}
      >
        <span>Begin</span>
        <ArrowRight size={18} />
      </motion.button>
    </motion.div>
  );
}
