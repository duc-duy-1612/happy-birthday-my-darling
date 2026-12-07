import React from 'react';
import { motion } from 'framer-motion';
import type { ModalId } from '../data/experienceContent';
import { PixelVinyl } from './pixels/PixelVinyl';
import { PixelCamera } from './pixels/PixelCamera';
import { PixelEnvelope } from './pixels/PixelEnvelope';
import { PixelQuestionBlock } from './pixels/PixelQuestionBlock';

interface DesktopHubProps {
  entranceKey: number;
  visitedModals: Set<ModalId>;
  onOpenModal: (modal: ModalId) => void;
}

const HUB_ITEMS: Array<{
  id: ModalId;
  label: string;
  initial: { x: number; y: number; rotate: number; opacity: number; scale: number };
  delay: number;
  renderIcon: () => React.ReactNode;
}> = [
  {
    id: 'music',
    label: 'Open birthday playlist music player',
    // Swoops in from top-left matching video 00:05.8 - 00:06.2
    initial: { x: -170, y: -115, rotate: -26, opacity: 0, scale: 0.88 },
    delay: 0.04,
    renderIcon: () => <PixelVinyl size="100%" />,
  },
  {
    id: 'seasons',
    label: 'Open your Seasons photo album',
    // Drops/swoops from upper-left matching video 00:06.0 & 00:13.2
    initial: { x: -95, y: -135, rotate: 14, opacity: 0, scale: 0.88 },
    delay: 0.1,
    renderIcon: () => <PixelCamera size="100%" />,
  },
  {
    id: 'letter',
    label: 'Open birthday letter',
    // Glides in from upper-right matching video 00:05.8 & 00:19.9
    initial: { x: 95, y: -110, rotate: 11, opacity: 0, scale: 0.88 },
    delay: 0.14,
    renderIcon: () => <PixelEnvelope size="100%" />,
  },
  {
    id: 'surprise',
    label: 'Open mystery birthday surprise',
    // Slides/arcs in from far right matching video 00:06.2 & 00:16.2
    initial: { x: 185, y: -95, rotate: 16, opacity: 0, scale: 0.88 },
    delay: 0.2,
    renderIcon: () => <PixelQuestionBlock size="100%" />,
  },
];

/**
 * Scene 3 (00:06, 00:13, 00:16, 00:20):
 * Four pixel-art desktop gift icons centered over the pastel forest backdrop,
 * replaying the playful curved swoop/tumble entrance every time the hub appears.
 */
export const DesktopHub: React.FC<DesktopHubProps> = ({
  entranceKey,
  visitedModals,
  onOpenModal,
}) => {
  return (
    <motion.section
      key={entranceKey}
      className="hub-stage"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      aria-label="Birthday surprise gifts menu"
    >
      <div className="hub-icon-row" role="list">
        {HUB_ITEMS.map((item) => (
          <motion.div
            key={item.id}
            role="listitem"
            className="hub-icon-slot"
            initial={item.initial}
            animate={{ x: 0, y: 0, rotate: 0, opacity: 1, scale: 1 }}
            transition={{
              type: 'spring',
              stiffness: 175,
              damping: 19,
              mass: 0.9,
              delay: item.delay,
            }}
          >
            <motion.button
              type="button"
              className={`hub-icon-btn hub-icon-btn--${item.id}`}
              onClick={() => onOpenModal(item.id)}
              aria-label={item.label}
              whileHover={{ y: -7, scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.18 }}
            >
              {item.renderIcon()}
            </motion.button>
            {visitedModals.has(item.id) && (
              <span className="hub-visited-heart" aria-label="Opened" title="Opened">
                ♥
              </span>
            )}
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};
