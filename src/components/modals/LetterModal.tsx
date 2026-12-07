import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { RetroModal } from '../RetroModal';
import { LETTER_CONTENT } from '../../data/experienceContent';
import { PixelBouquet } from '../pixels/PixelBouquet';

interface LetterModalProps {
  onClose: () => void;
}

/**
 * Modal 3 (00:16.7 - 00:19.6):
 * Lowercase monospace typewriter letter starting immediately with "to my special one,"
 * (matching video timing 00:17 -> 00:19), then gently typing the rest of the note,
 * paired with a swaying pixel-art pink rose bouquet on the right margin.
 */
export const LetterModal: React.FC<LetterModalProps> = ({ onClose }) => {
  const fullText = useMemo(
    () => `${LETTER_CONTENT.openingLine}\n\n${LETTER_CONTENT.bodyParagraphs.join('\n\n')}`,
    [],
  );

  const [charCount, setCharCount] = useState(0);
  const isDone = charCount >= fullText.length;

  useEffect(() => {
    if (isDone) return;

    const openingLen = LETTER_CONTENT.openingLine.length;
    // Match the video's gentle pace on "to my special one," (~85ms/char), pause briefly after the salutation,
    // then type the body smoothly (~34ms/char).
    const delay =
      charCount === 0
        ? 180
        : charCount === openingLen
          ? 780
          : charCount < openingLen
            ? 82
            : 34;

    const timer = window.setTimeout(() => {
      setCharCount((c) => Math.min(c + 1, fullText.length));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charCount, fullText.length, isDone]);

  const handleToggleReveal = () => {
    if (!isDone) {
      setCharCount(fullText.length);
    } else {
      setCharCount(0);
    }
  };

  const visibleText = fullText.slice(0, charCount);

  return (
    <RetroModal title="Birthday letter" onClose={onClose} className="modal-letter">
      <div className="letter-layout">
        <div
          className="letter-paper"
          onClick={handleToggleReveal}
          title={isDone ? 'Click to replay typing' : 'Click to show full letter'}
        >
          <p className="letter-text">
            {visibleText}
            <span className={`letter-caret ${isDone ? 'letter-caret--done' : ''}`} aria-hidden="true" />
          </p>
        </div>

        <motion.div
          className="letter-bouquet-wrap"
          initial={{ opacity: 0, scale: 0.9, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="letter-bouquet-sway">
            <PixelBouquet size="100%" />
          </div>
        </motion.div>
      </div>
    </RetroModal>
  );
};
