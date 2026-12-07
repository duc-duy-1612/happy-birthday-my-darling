import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

interface HeroGreetingProps {
  isFinale?: boolean;
  onContinue: () => void;
}

const STICKERS = [
  { text: 'happy', colorClass: 'sticker-word--blue', rotate: -2.4, offsetClass: 'sticker-card--1', delay: 0.08 },
  { text: 'birthday,', colorClass: 'sticker-word--pink', rotate: 3.4, offsetClass: 'sticker-card--2', delay: 0.34 },
  { text: 'darling!', colorClass: 'sticker-word--olive', rotate: -1.4, offsetClass: 'sticker-card--3', delay: 0.62 },
] as const;

// Deterministic pastel pixel confetti specks gently celebrating around the greeting
const PIXEL_CONFETTI = [
  { id: 'c1', left: '14%', color: '#f58ec5', size: 8, delay: 0.1, dur: 4.8, drift: 18 },
  { id: 'c2', left: '22%', color: '#64c6ee', size: 7, delay: 0.7, dur: 5.4, drift: -14 },
  { id: 'c3', left: '31%', color: '#ffe066', size: 8, delay: 0.25, dur: 4.6, drift: 12 },
  { id: 'c4', left: '39%', color: '#c496e8', size: 7, delay: 1.1, dur: 5.2, drift: -18 },
  { id: 'c5', left: '48%', color: '#ff9ebb', size: 9, delay: 0.4, dur: 4.9, drift: 16 },
  { id: 'c6', left: '57%', color: '#8ee0b5', size: 7, delay: 0.95, dur: 5.5, drift: -12 },
  { id: 'c7', left: '66%', color: '#ffe066', size: 8, delay: 0.2, dur: 4.7, drift: 14 },
  { id: 'c8', left: '74%', color: '#64c6ee', size: 8, delay: 0.8, dur: 5.1, drift: -16 },
  { id: 'c9', left: '83%', color: '#f58ec5', size: 7, delay: 0.45, dur: 4.9, drift: 12 },
  { id: 'c10', left: '27%', color: '#ffffff', size: 6, delay: 1.5, dur: 5.6, drift: 10 },
  { id: 'c11', left: '62%', color: '#ffffff', size: 6, delay: 1.3, dur: 5.3, drift: -10 },
  { id: 'c12', left: '44%', color: '#7ad79d', size: 7, delay: 1.7, dur: 5.0, drift: 15 },
];

/**
 * Scene 2 & Finale:
 * Three tilted paper sticker cards ("happy" / "birthday," / "darling!")
 * with thin inset gray frames, sequential blur-to-sharp reveal,
 * and gentle pastel pixel confetti specks.
 */
export const HeroGreeting: React.FC<HeroGreetingProps> = ({ isFinale = false, onContinue }) => {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onContinue();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onContinue]);

  return (
    <motion.section
      className="greeting-stage"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onClick={onContinue}
      aria-label="Happy birthday darling greeting"
    >
      {/* Gentle pastel pixel confetti layer */}
      <div className="pixel-confetti-layer" aria-hidden="true">
        {PIXEL_CONFETTI.map((p) => (
          <span
            key={p.id}
            className="pixel-confetti-piece"
            style={{
              left: p.left,
              width: `${p.size}px`,
              height: `${p.size}px`,
              backgroundColor: p.color,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.dur}s`,
              ['--confetti-drift' as string]: `${p.drift}px`,
            }}
          />
        ))}
      </div>

      <button
        type="button"
        className="sticker-stack-button"
        onClick={(e) => {
          e.stopPropagation();
          onContinue();
        }}
        aria-label={
          isFinale
            ? 'Happy birthday darling! Click to explore gifts again'
            : 'Happy birthday darling! Click to open birthday gifts'
        }
      >
        <div className="sticker-stack">
          {STICKERS.map((item) => (
            <motion.div
              key={item.text}
              className={`sticker-card ${item.offsetClass}`}
              initial={{
                opacity: 0,
                scale: 0.94,
                rotate: item.rotate,
                filter: 'blur(14px)',
              }}
              animate={{
                opacity: 1,
                scale: 1,
                rotate: item.rotate,
                filter: 'blur(0px)',
              }}
              transition={{
                duration: 0.5,
                delay: item.delay,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="sticker-card-inner">
                <span className={`sticker-word ${item.colorClass}`}>{item.text}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </button>
    </motion.section>
  );
};
