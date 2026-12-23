import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import winterVillageDay from '../../assets/winter-village-day.jpg';
import cottageInterior from '../../assets/cottage-interior.jpg';
import santaFinale from '../../assets/santa-finale.jpg';
import type { AppStage } from '../../types/gift';

interface VillageBackdropProps {
  stage: AppStage;
}

function getStageImage(stage: AppStage): { key: string; src: string; alt: string } {
  if (stage === 'greeting') {
    return {
      key: 'village',
      src: winterVillageDay,
      alt: 'Daylight Christmas Winter Village',
    };
  }
  if (stage === 'complete') {
    return {
      key: 'finale',
      src: santaFinale,
      alt: 'Santa Claus beside his sleigh in the winter village',
    };
  }
  return {
    key: 'cottage',
    src: cottageInterior,
    alt: 'Cozy Christmas Cottage Interior',
  };
}

export function VillageBackdrop({ stage }: VillageBackdropProps) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const media = getStageImage(stage);
  const isHero = stage === 'greeting';
  const dimForBoxes = stage === 'shuffle' || stage === 'reveal';

  useEffect(() => {
    const handleMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      setOffset({ x: -nx * 10, y: -ny * 7 });
    };
    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, []);

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        backgroundColor: '#dceaf7',
      }}
    >
      <AnimatePresence mode="sync">
        <motion.img
          key={media.key}
          src={media.src}
          alt={media.alt}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.75, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            top: '-2%',
            left: '-2%',
            width: '104%',
            height: '104%',
            objectFit: 'cover',
            objectPosition: 'center center',
            display: 'block',
            transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${isHero ? 1.03 : 1.06})`,
            transition: 'transform 0.25s ease-out, filter 0.6s ease',
            filter: dimForBoxes ? 'blur(4px) brightness(0.86)' : 'none',
          }}
        />
      </AnimatePresence>

      {/* Soft Sunlit Warm Glow (Lantern / Fireplace) */}
      <motion.div
        animate={{
          opacity: isHero ? [0.25, 0.5, 0.3, 0.52, 0.28] : 0.14,
          scale: [0.96, 1.06, 0.98, 1.08, 0.96],
        }}
        transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          top: '16%',
          right: '14%',
          width: '16vw',
          height: '16vw',
          minWidth: '140px',
          minHeight: '140px',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(255, 224, 130, 0.5) 0%, rgba(251, 191, 36, 0.15) 45%, transparent 72%)',
          mixBlendMode: 'screen',
        }}
      />

      {/* Subtle Soft Frosted Halo in Center for Crisp Text Readability */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: isHero
            ? 'radial-gradient(circle at 50% 42%, rgba(255, 255, 255, 0.34) 0%, rgba(255, 255, 255, 0.08) 44%, transparent 72%)'
            : 'radial-gradient(circle at 50% 46%, rgba(255, 255, 255, 0.14) 0%, transparent 70%)',
        }}
      />
    </div>
  );
}
