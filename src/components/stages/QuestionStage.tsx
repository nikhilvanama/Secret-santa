import { useState, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import { Gift } from 'lucide-react';

interface QuestionStageProps {
  onAccept: () => void;
}

const DODGE_MESSAGES = [
  'No, Thanks',
  'Are you sure?',
  'Really?',
  'Santa insists!',
  'Nice try...',
  'Not an option!',
];

export function QuestionStage({ onAccept }: QuestionStageProps) {
  const [dodgeCount, setDodgeCount] = useState(0);
  const [screenPos, setScreenPos] = useState<{ left: number; top: number } | null>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const dodge = useCallback(() => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const btnHalfW = 95;
    const btnHalfH = 28;
    const pad = 28;

    const rect = contentRef.current?.getBoundingClientRect();

    let chosenX = vw * 0.2;
    let chosenY = vh * 0.78;

    for (let attempt = 0; attempt < 30; attempt++) {
      const x = btnHalfW + 24 + Math.random() * Math.max(40, vw - (btnHalfW + 24) * 2);
      const y = btnHalfH + 64 + Math.random() * Math.max(40, vh - (btnHalfH + 64) * 2);

      // Avoid overlapping the text + Yes button block
      const overlapsContent =
        rect &&
        x + btnHalfW + pad > rect.left &&
        x - btnHalfW - pad < rect.right &&
        y + btnHalfH + pad > rect.top &&
        y - btnHalfH - pad < rect.bottom;

      // Avoid overlapping the top-right Sound toggle
      const overlapsSound = x > vw - 180 && y < 90;

      if (!overlapsContent && !overlapsSound) {
        chosenX = x;
        chosenY = y;
        break;
      }
    }

    setScreenPos({ left: chosenX, top: chosenY });
    setDodgeCount((c) => c + 1);
  }, []);

  const noLabel = DODGE_MESSAGES[Math.min(dodgeCount, DODGE_MESSAGES.length - 1)];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -14 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="ui-interactive"
      style={{
        width: '100%',
        maxWidth: '1200px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-start',
        paddingLeft: 'clamp(0px, 8vw, 132px)',
        paddingBottom: 'clamp(6rem, 26vh, 15rem)',
        pointerEvents: 'none',
      }}
    >
      <div
        ref={contentRef}
        style={{
          maxWidth: '410px',
          width: '100%',
          textAlign: 'center',
          pointerEvents: 'auto',
          padding: '1rem 1rem',
        }}
      >
        <div
          style={{
            width: '46px',
            height: '46px',
            borderRadius: '50%',
            margin: '0 auto 0.85rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(255, 248, 235, 0.16)',
            border: '1px solid rgba(253, 230, 138, 0.5)',
            color: '#fde68a',
            backdropFilter: 'blur(6px)',
            boxShadow: '0 6px 20px rgba(0,0,0,0.35)',
          }}
        >
          <Gift size={22} />
        </div>

        <h2
          className="font-display"
          style={{
            fontSize: 'clamp(1.45rem, 2.8vw, 1.9rem)',
            fontWeight: 400,
            lineHeight: 1.2,
            color: '#fff9ee',
            marginBottom: '0.6rem',
            textShadow: '0 3px 18px rgba(18, 9, 4, 0.88), 0 1px 4px rgba(0, 0, 0, 0.7)',
          }}
        >
          Would you like to accept your Secret Santa gift?
        </h2>

        <p
          style={{
            fontSize: '0.94rem',
            lineHeight: 1.5,
            color: '#f5e6cf',
            marginBottom: '1.5rem',
            textShadow: '0 2px 12px rgba(18, 9, 4, 0.9)',
          }}
        >
          {dodgeCount === 0
            ? 'Three curated gift cards are waiting on the table.'
            : 'Secret Santa wrapped these just for you—you have to accept!'}
        </p>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.9rem',
            flexWrap: 'wrap',
          }}
        >
          <button onClick={onAccept} className="btn-crimson-gold">
            Yes, Accept Gift
          </button>

          {!screenPos && (
            <button
              type="button"
              onPointerEnter={dodge}
              onTouchStart={(e) => {
                e.preventDefault();
                dodge();
              }}
              onClick={(e) => {
                e.preventDefault();
                dodge();
              }}
              style={{
                background: 'rgba(255, 250, 242, 0.9)',
                color: '#1e293b',
                fontWeight: 600,
                border: '1px solid rgba(240, 203, 110, 0.65)',
                borderRadius: '999px',
                padding: '0.85rem 1.7rem',
                fontSize: '0.95rem',
                cursor: 'pointer',
                boxShadow: '0 8px 20px rgba(0, 0, 0, 0.28)',
                userSelect: 'none',
                touchAction: 'none',
              }}
            >
              {noLabel}
            </button>
          )}
        </div>
      </div>

      {/* Free-roaming "No" button across the entire screen */}
      {screenPos && (
        <motion.button
          type="button"
          initial={false}
          animate={{
            left: screenPos.left,
            top: screenPos.top,
          }}
          transition={{ type: 'spring', stiffness: 360, damping: 24 }}
          onPointerEnter={dodge}
          onTouchStart={(e) => {
            e.preventDefault();
            dodge();
          }}
          onClick={(e) => {
            e.preventDefault();
            dodge();
          }}
          style={{
            position: 'fixed',
            zIndex: 50,
            pointerEvents: 'auto',
            transform: 'translate(-50%, -50%)',
            background: 'rgba(255, 250, 242, 0.94)',
            color: '#7f1d1d',
            fontWeight: 600,
            border: '1.5px solid #f0cb6e',
            borderRadius: '999px',
            padding: '0.82rem 1.65rem',
            fontSize: '0.95rem',
            cursor: 'pointer',
            boxShadow: '0 10px 28px rgba(0, 0, 0, 0.38)',
            userSelect: 'none',
            touchAction: 'none',
            whiteSpace: 'nowrap',
          }}
        >
          {noLabel}
        </motion.button>
      )}
    </motion.div>
  );
}
