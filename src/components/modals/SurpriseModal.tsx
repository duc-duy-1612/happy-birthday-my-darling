import React from 'react';
import { motion } from 'framer-motion';
import { RetroModal } from '../RetroModal';
import { SURPRISE_PORTRAIT } from '../../data/experienceContent';
import { PixelCake } from '../pixels/PixelCake';
import { PixelPartyHat } from '../pixels/PixelPartyHat';
import { PixelStar } from '../pixels/PixelStar';

interface SurpriseModalProps {
  onClose: () => void;
}

const DECORATIVE_STARS = [
  { id: 'st-1', color: '#4c94e8', x: '17%', y: '18%', size: 22, delay: 0.25 },
  { id: 'st-2', color: '#39a853', x: '34%', y: '9%', size: 22, delay: 0.32 },
  { id: 'st-3', color: '#e53935', x: '29.5%', y: '30%', size: 22, delay: 0.38 },
  { id: 'st-4', color: '#f2a52a', x: '27.5%', y: '67%', size: 21, delay: 0.44 },
  { id: 'st-5', color: '#f28ca8', x: '67.5%', y: '16%', size: 21, delay: 0.35 },
  { id: 'st-6', color: '#39a853', x: '65.5%', y: '66%', size: 22, delay: 0.48 },
  { id: 'st-7', color: '#e8d738', x: '64.5%', y: '85%', size: 21, delay: 0.54 },
  { id: 'st-8', color: '#e53935', x: '51%', y: '88%', size: 22, delay: 0.5 },
];

/**
 * Modal 4 (00:20.8 - 00:23.2):
 * Circular birthday portrait crowned with a tilted yellow confetti pixel party hat,
 * overlapping pixel birthday cake at bottom-left, 8 twinkling colorful pixel stars,
 * and 9 lowercase monospace compliments arranged in left (4) and right (5) arcs.
 */
export const SurpriseModal: React.FC<SurpriseModalProps> = ({ onClose }) => {
  return (
    <RetroModal title="Birthday portrait and wishes" onClose={onClose} className="modal-surprise">
      <div className="surprise-stage">
        {/* Scattered colorful pixel stars matching crop_22_3s.png */}
        {DECORATIVE_STARS.map((star) => (
          <motion.span
            key={star.id}
            className="surprise-star"
            style={{ left: star.x, top: star.y }}
            initial={{ opacity: 0, scale: 0.3, rotate: -25 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{
              type: 'spring',
              stiffness: 240,
              damping: 16,
              delay: star.delay,
            }}
          >
            <PixelStar color={star.color} size={star.size} className="surprise-star-twinkle" />
          </motion.span>
        ))}

        {/* Left arc of 4 compliments */}
        <ul className="compliments-col compliments-col--left" role="list">
          {SURPRISE_PORTRAIT.leftCompliments.map((word, idx) => (
            <motion.li
              key={word}
              className={`compliment-word compliment-left-${idx + 1}`}
              initial={{ opacity: 0, x: -10, filter: 'blur(6px)' }}
              animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.38, delay: 0.24 + idx * 0.08 }}
            >
              {word}
            </motion.li>
          ))}
        </ul>

        {/* Center circular portrait + party hat + pixel cake */}
        <div className="portrait-cluster">
          <motion.div
            className="portrait-circle-frame"
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
          >
            <img
              src={SURPRISE_PORTRAIT.src}
              alt={SURPRISE_PORTRAIT.alt}
              className="portrait-img"
            />
          </motion.div>

          {/* Yellow confetti pixel party hat on top-right of portrait */}
          <motion.div
            className="portrait-hat"
            initial={{ opacity: 0, scale: 0.5, y: -20, rotate: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotate: 32 }}
            transition={{ type: 'spring', stiffness: 220, damping: 15, delay: 0.16 }}
          >
            <PixelPartyHat size="100%" />
          </motion.div>

          {/* Pixel birthday cake overlapping bottom-left of portrait */}
          <motion.div
            className="portrait-cake"
            initial={{ opacity: 0, scale: 0.65, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 220, damping: 16, delay: 0.22 }}
          >
            <PixelCake size="100%" />
          </motion.div>
        </div>

        {/* Right arc of 5 compliments */}
        <ul className="compliments-col compliments-col--right" role="list">
          {SURPRISE_PORTRAIT.rightCompliments.map((word, idx) => (
            <motion.li
              key={word}
              className={`compliment-word compliment-right-${idx + 1}`}
              initial={{ opacity: 0, x: 10, filter: 'blur(6px)' }}
              animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.38, delay: 0.26 + idx * 0.08 }}
            >
              {word}
            </motion.li>
          ))}
        </ul>
      </div>
    </RetroModal>
  );
};
