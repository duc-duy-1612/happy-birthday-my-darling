import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface RetroModalProps {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
  className?: string;
}

/**
 * Reusable pastel cream retro OS modal window matching all 4 modals in the reference:
 * rounded cream shell, classic top-right '_' and 'X' square chrome buttons,
 * and thin dark hairline inner viewport frame.
 */
export const RetroModal: React.FC<RetroModalProps> = ({
  title,
  onClose,
  children,
  className = '',
}) => {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <motion.div
      className="retro-modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <motion.div
        className={`retro-modal-shell ${className}`}
        initial={{ opacity: 0, scale: 0.94, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 8 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="retro-modal-chrome">
          <div className="retro-chrome-buttons">
            <button
              type="button"
              className="retro-chrome-btn"
              onClick={onClose}
              aria-label={`Minimize ${title}`}
              title="Minimize"
            >
              <span className="chrome-glyph-min" aria-hidden="true" />
            </button>
            <button
              ref={closeBtnRef}
              type="button"
              className="retro-chrome-btn"
              onClick={onClose}
              aria-label={`Close ${title}`}
              title="Close"
            >
              <span className="chrome-glyph-close" aria-hidden="true">×</span>
            </button>
          </div>
        </div>

        <div className="retro-modal-viewport">{children}</div>
      </motion.div>
    </motion.div>
  );
};
