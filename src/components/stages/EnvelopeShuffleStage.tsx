import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { ArrowRight, Sparkles } from 'lucide-react';
import { MYSTERY_ENVELOPES, MYNTRA_VOUCHER, type GiftVoucher, type ShufflePhase } from '../../types/gift';
import { MyntraChristmasCard } from '../common/MyntraChristmasCard';
import envelopeBg from '../../assets/envelope-bg.jpg';
import { festiveAudio } from '../../utils/sound';

interface EnvelopeShuffleStageProps {
  initialCongrats?: boolean;
  onEnvelopePicked?: () => void;
  onRevealComplete: (voucher: GiftVoucher) => void;
}

function swapPair(arr: [number, number, number]): [number, number, number] {
  const next: [number, number, number] = [...arr] as [number, number, number];
  const pairs: [number, number][] = [
    [0, 1],
    [1, 2],
    [0, 2],
  ];
  const [a, b] = pairs[Math.floor(Math.random() * pairs.length)];
  const tmp = next[a];
  next[a] = next[b];
  next[b] = tmp;
  return next;
}

const BG_FLAKES = [
  { x: '8%', y: '16%', size: 18, delay: 0 },
  { x: '20%', y: '28%', size: 12, delay: 0.8 },
  { x: '78%', y: '18%', size: 16, delay: 0.4 },
  { x: '88%', y: '34%', size: 13, delay: 1.2 },
  { x: '14%', y: '56%', size: 14, delay: 0.6 },
  { x: '85%', y: '58%', size: 18, delay: 1.5 },
  { x: '48%', y: '10%', size: 12, delay: 0.9 },
];

const SELECTION_SNOW = Array.from({ length: 34 }, (_, i) => ({
  id: i,
  left: `${(i * 29 + 7) % 98}%`,
  size: 10 + (i % 4) * 4,
  duration: 5.5 + (i % 5) * 1.1,
  delay: (i % 7) * 0.65,
  drift: (i % 2 === 0 ? 1 : -1) * (18 + (i % 3) * 12),
  color: i % 4 === 0 ? '#d4af37' : i % 3 === 0 ? '#f43f5e' : '#94a3b8',
  char: i % 3 === 0 ? '❄' : '•',
}));

export function EnvelopeShuffleStage({
  initialCongrats = false,
  onEnvelopePicked,
  onRevealComplete,
}: EnvelopeShuffleStageProps) {
  const [phase, setPhase] = useState<ShufflePhase>(initialCongrats ? 'opening' : 'counting');
  const [countdown, setCountdown] = useState<number | null>(initialCongrats ? null : 3);
  const [slotOrder, setSlotOrder] = useState<[number, number, number]>([0, 1, 2]);
  const [selectedId, setSelectedId] = useState<string | null>(initialCongrats ? 'env-1' : null);
  const [flapOpen, setFlapOpen] = useState(initialCongrats);
  const [cardRisen, setCardRisen] = useState(initialCongrats);
  const [showBigCongrats, setShowBigCongrats] = useState(initialCongrats);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  useEffect(() => {
    if (initialCongrats) return;
    const timers: number[] = [];

    timers.push(
      window.setTimeout(() => {
        setCountdown(2);
        setSlotOrder((prev) => swapPair(prev));
      }, 750)
    );
    timers.push(
      window.setTimeout(() => {
        setCountdown(1);
        setSlotOrder((prev) => swapPair(prev));
      }, 1500)
    );
    timers.push(
      window.setTimeout(() => {
        setCountdown(null);
        setPhase('shuffling');
        setSlotOrder((prev) => swapPair(prev));
      }, 2200)
    );
    timers.push(
      window.setTimeout(() => {
        setSlotOrder((prev) => swapPair(prev));
      }, 2750)
    );
    timers.push(
      window.setTimeout(() => {
        setSlotOrder((prev) => swapPair(prev));
      }, 3300)
    );
    timers.push(
      window.setTimeout(() => {
        setPhase('pick');
      }, 3950)
    );

    return () => timers.forEach((id) => clearTimeout(id));
  }, []);

  const handlePick = (envId: string) => {
    if (phase !== 'pick' || selectedId) return;
    setSelectedId(envId);
    setPhase('opening');
    onEnvelopePicked?.();
    festiveAudio.playRevealChime();

    window.setTimeout(() => {
      setFlapOpen(true);
    }, 500);

    window.setTimeout(() => {
      setCardRisen(true);
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.58 },
        colors: ['#d4af37', '#f3cf72', '#9f1239', '#f43f5e'],
      });
    }, 1150);

    window.setTimeout(() => {
      setShowBigCongrats(true);
    }, 2400);
  };

  const spreadX = isMobile ? 124 : 345;
  const slotX = [-spreadX, 0, spreadX];

  let heading = 'Shuffling Mystery Envelopes';
  let subtext = 'Watch closely as the envelopes change places.';
  if (phase === 'pick') {
    heading = 'Choose an Envelope';
    subtext = 'Select any one to slowly reveal your Secret Santa gift.';
  } else if (phase === 'opening') {
    heading = cardRisen ? 'A Gift From Secret Santa' : 'Unsealing Your Envelope...';
    subtext = cardRisen
      ? `${MYNTRA_VOUCHER.brand} ${MYNTRA_VOUCHER.amount} Gift Card`
      : 'Opening your surprise...';
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="ui-interactive"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 20,
        backgroundColor: '#ffffff',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem 1.25rem',
        overflow: 'hidden',
      }}
    >
      {/* Luxury White Christmas Gifting Background Image */}
      <img
        src={envelopeBg}
        alt=""
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          width: '100vw',
          height: '100vh',
          objectFit: 'cover',
          objectPosition: 'center center',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      {/* Floating Delicate Snowflakes & Gold Sparkles */}
      {BG_FLAKES.map((f, i) => (
        <motion.div
          key={i}
          animate={{ y: [0, 12, 0], opacity: [0.35, 0.7, 0.35] }}
          transition={{ duration: 4.5 + i * 0.4, repeat: Infinity, delay: f.delay, ease: 'easeInOut' }}
          style={{
            position: 'fixed',
            left: f.x,
            top: f.y,
            fontSize: `${f.size}px`,
            color: i % 2 === 0 ? '#e11d48' : '#d4af37',
            opacity: 0.35,
            pointerEvents: 'none',
            zIndex: 1,
          }}
        >
          {i % 2 === 0 ? '❄' : '✦'}
        </motion.div>
      ))}

      {/* Gentle Festive Snowfall After Envelope Selection */}
      {selectedId !== null && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            pointerEvents: 'none',
            overflow: 'hidden',
            zIndex: 5,
          }}
        >
          {SELECTION_SNOW.map((flake) => (
            <motion.div
              key={flake.id}
              initial={{ y: '-8vh', x: 0, opacity: 0 }}
              animate={{
                y: '108vh',
                x: [0, flake.drift, 0],
                opacity: [0, 0.75, 0.75, 0],
                rotate: flake.char === '❄' ? [0, 180, 360] : 0,
              }}
              transition={{
                duration: flake.duration,
                repeat: Infinity,
                delay: flake.delay,
                ease: 'linear',
              }}
              style={{
                position: 'absolute',
                left: flake.left,
                top: 0,
                fontSize: `${flake.size}px`,
                color: flake.color,
                userSelect: 'none',
              }}
            >
              {flake.char}
            </motion.div>
          ))}
        </div>
      )}

      {/* Minimalist Top Header (shown during shuffle, pick, and unsealing) */}
      {!showBigCongrats && (
        <div style={{ textAlign: 'center', marginBottom: isMobile ? '1.1rem' : '1.35rem', minHeight: '82px', zIndex: 2 }}>
          <motion.h2
            key={heading}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="font-display"
            style={{
              fontSize: 'clamp(1.6rem, 3.2vw, 2.25rem)',
              fontWeight: 700,
              color: '#881337',
              letterSpacing: '0.01em',
            }}
          >
            {heading}
          </motion.h2>
          <p
            style={{
              fontSize: '0.95rem',
              color: '#64748b',
              marginTop: '0.45rem',
              fontWeight: 500,
            }}
          >
            {subtext}
          </p>

          {countdown !== null && (
            <motion.div
              key={countdown}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="font-display"
              style={{
                marginTop: '0.85rem',
                fontSize: '2.5rem',
                fontWeight: 700,
                color: '#be123c',
              }}
            >
              {countdown}
            </motion.div>
          )}
        </div>
      )}

      {/* Big Attractive Congrats Showcase + Claim Button */}
      <AnimatePresence>
        {showBigCongrats && (
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'relative',
              zIndex: 10,
              width: '100%',
              maxWidth: '520px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.35rem 1rem',
                borderRadius: '999px',
                background: 'rgba(159, 18, 57, 0.08)',
                border: '1px solid rgba(159, 18, 57, 0.25)',
                color: '#9f1239',
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                marginBottom: '0.75rem',
              }}
            >
              <Sparkles size={14} />
              <span>Congratulations</span>
            </div>

            <h2
              className="font-display"
              style={{
                fontSize: 'clamp(1.7rem, 3.6vw, 2.35rem)',
                fontWeight: 700,
                color: '#881337',
                marginBottom: '0.35rem',
              }}
            >
              You Won a {MYNTRA_VOUCHER.brand} {MYNTRA_VOUCHER.amount} Gift Card!
            </h2>
            <p style={{ fontSize: '0.94rem', color: '#475569', marginBottom: '1.5rem' }}>
              A special Christmas treat from your Secret Santa.
            </p>

            {/* Big Glowing Myntra Card */}
            <motion.div
              whileHover={{ scale: 1.02, y: -4 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              style={{
                width: '100%',
                borderRadius: '18px',
                boxShadow: '0 24px 55px rgba(159, 18, 57, 0.24), 0 0 38px rgba(243, 207, 114, 0.35)',
                marginBottom: '1.85rem',
              }}
            >
              <MyntraChristmasCard />
            </motion.div>

            <button
              onClick={() => onRevealComplete(MYNTRA_VOUCHER)}
              className="btn-crimson-gold"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.6rem',
                padding: '0.9rem 2.6rem',
                fontSize: '1.05rem',
              }}
            >
              <span>Claim Your Gift</span>
              <ArrowRight size={18} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3 Identical Luxury Envelopes Stage */}
      {!showBigCongrats && (
      <div
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '1060px',
          height: isMobile ? '220px' : '260px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          perspective: '1200px',
          zIndex: 3,
        }}
      >
        {MYSTERY_ENVELOPES.map((env, idx) => {
          const slotIdx = slotOrder[idx];
          const isSelected = selectedId === env.id;
          const isOtherSelected = selectedId !== null && !isSelected;

          const targetX = isSelected ? 0 : slotX[slotIdx];
          const targetY = isSelected ? 28 : 0;
          const targetScale = isSelected ? (isMobile ? 1.15 : 1.2) : isOtherSelected ? 0.85 : 1;

          const envWidth = isMobile ? 112 : 268;
          const envHeight = isMobile ? 80 : 184;

          return (
            <motion.div
              key={env.id}
              initial={false}
              animate={{
                x: targetX,
                y: targetY,
                scale: targetScale,
                opacity: isOtherSelected ? 0 : 1,
              }}
              whileHover={
                phase === 'pick' && !selectedId
                  ? { y: -14, scale: 1.05 }
                  : undefined
              }
              transition={{
                x: { type: 'spring', stiffness: 190, damping: 22 },
                y: { type: 'spring', stiffness: 200, damping: 22 },
                scale: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
                opacity: { duration: 0.45 },
              }}
              onClick={() => handlePick(env.id)}
              style={{
                position: 'absolute',
                width: `${envWidth}px`,
                height: `${envHeight}px`,
                cursor: phase === 'pick' ? 'pointer' : 'default',
                pointerEvents: isOtherSelected ? 'none' : 'auto',
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Soft Realistic Floor Shadow */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '-20px',
                  left: '10%',
                  width: '80%',
                  height: '18px',
                  background: 'radial-gradient(ellipse, rgba(136, 19, 55, 0.22) 0%, transparent 72%)',
                  pointerEvents: 'none',
                }}
              />

              {/* Envelope Back & Inner Gold Foil */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, #f3cf72 0%, #d4af37 100%)',
                  border: `1.5px solid ${env.borderColor}`,
                  boxShadow: '0 20px 42px rgba(136, 19, 55, 0.2)',
                }}
              />

              {/* Rising Myntra Christmas Gift Card */}
              {isSelected && (
                <motion.div
                  initial={{ y: 0, opacity: 0 }}
                  animate={{
                    y: cardRisen ? (isMobile ? -80 : -118) : 0,
                    opacity: cardRisen ? 1 : 0,
                  }}
                  transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    position: 'absolute',
                    left: '5%',
                    top: '6%',
                    width: '90%',
                    zIndex: 2,
                  }}
                >
                  <MyntraChristmasCard compact />
                </motion.div>
              )}

              {/* Envelope Front Pocket (Crimson Velvet + Ornate Gold Foil Trim) */}
              <svg
                viewBox="0 0 268 184"
                preserveAspectRatio="none"
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  borderRadius: '12px',
                  zIndex: 3,
                  pointerEvents: 'none',
                }}
              >
                <defs>
                  <linearGradient id="crimsonPocket" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#b51640" />
                    <stop offset="50%" stopColor="#931033" />
                    <stop offset="100%" stopColor="#720a26" />
                  </linearGradient>
                  <linearGradient id="crimsonBottom" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#9f1239" />
                    <stop offset="100%" stopColor="#6b0823" />
                  </linearGradient>
                </defs>
                {/* Left & Right Side Flaps */}
                <polygon points="0,0 134,96 0,184" fill="url(#crimsonPocket)" stroke="#e5c158" strokeWidth="1.4" />
                <polygon points="268,0 134,96 268,184" fill="url(#crimsonPocket)" stroke="#e5c158" strokeWidth="1.4" />
                {/* Bottom Fold */}
                <polygon points="0,184 134,86 268,184" fill="url(#crimsonBottom)" stroke="#f3cf72" strokeWidth="1.6" />
                {/* Delicate Gold Foil Double Border Frame */}
                <rect
                  x="7"
                  y="7"
                  width="254"
                  height="170"
                  rx="8"
                  fill="none"
                  stroke="rgba(243, 207, 114, 0.48)"
                  strokeWidth="1.1"
                  strokeDasharray="5 3"
                />
                {/* Ornate Gold Corner Flourishes */}
                <path d="M 14 26 L 14 14 L 26 14" fill="none" stroke="#f3cf72" strokeWidth="1.6" opacity="0.8" />
                <path d="M 242 14 L 254 14 L 254 26" fill="none" stroke="#f3cf72" strokeWidth="1.6" opacity="0.8" />
                <path d="M 14 158 L 14 170 L 26 170" fill="none" stroke="#f3cf72" strokeWidth="1.6" opacity="0.8" />
                <path d="M 242 170 L 254 170 L 254 158" fill="none" stroke="#f3cf72" strokeWidth="1.6" opacity="0.8" />
                {/* Embossed Gold Foil Label */}
                <text
                  x="134"
                  y="156"
                  textAnchor="middle"
                  fill="rgba(253, 230, 138, 0.78)"
                  fontSize="11"
                  fontStyle="italic"
                  fontFamily="Georgia, serif"
                  letterSpacing="1.8"
                >
                  Secret Santa
                </text>
              </svg>

              {/* Top Animated Flap + 3D Layered Gold Wax Seal */}
              <motion.div
                initial={false}
                animate={{
                  rotateX: isSelected && flapOpen ? 180 : 0,
                }}
                transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '58%',
                  transformOrigin: 'top center',
                  transformStyle: 'preserve-3d',
                  zIndex: isSelected && flapOpen ? 1 : 4,
                  pointerEvents: 'none',
                }}
              >
                <svg
                  viewBox="0 0 268 106"
                  preserveAspectRatio="none"
                  style={{ width: '100%', height: '100%', overflow: 'visible' }}
                >
                  <polygon
                    points="0,0 268,0 134,104"
                    fill="#9f1239"
                    stroke="#f3cf72"
                    strokeWidth="1.6"
                  />
                  <polygon
                    points="12,5 256,5 134,96"
                    fill="none"
                    stroke="rgba(243, 207, 114, 0.35)"
                    strokeWidth="1"
                    strokeDasharray="4 3"
                  />
                </svg>

                {/* Embossed Gold Wax Seal */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: isMobile ? '-14px' : '-20px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: isMobile ? '28px' : '44px',
                    height: isMobile ? '28px' : '44px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle at 32% 32%, #fef9c3, #e5c158 52%, #a16207 100%)',
                    border: '2px solid #fffbeb',
                    outline: '2px solid rgba(212, 175, 55, 0.45)',
                    boxShadow: '0 8px 18px rgba(0, 0, 0, 0.32)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#7f1d1d',
                    fontSize: isMobile ? '12px' : '18px',
                    fontWeight: 700,
                    opacity: isSelected && flapOpen ? 0 : 1,
                    transition: 'opacity 0.25s ease',
                  }}
                >
                  ✦
                </div>
              </motion.div>
            </motion.div>
          );
        })}
      </div>
      )}
    </motion.div>
  );
}
