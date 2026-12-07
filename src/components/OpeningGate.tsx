import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { OPENING_STEPS } from '../data/experienceContent';
import { PixelCake } from './pixels/PixelCake';

interface OpeningGateProps {
  onAccept: () => void;
}

/**
 * Scene 1 (00:00 - 00:03.7):
 * Cascading retro cocoa-brown OS popup windows on a warm cream stage.
 * Clicking "No" -> spawns Dialog 2 ("OOOPS ERROR! Try it, please.")
 * Clicking "Ignore" -> spawns Dialog 3 ("Are you sure about that? Give me a chance.")
 * with a giant "Ok" button and tiny muted micro-button.
 */
export const OpeningGate: React.FC<OpeningGateProps> = ({ onAccept }) => {
  const [stepIndex, setStepIndex] = useState(0);
  const [nudgeTiny, setNudgeTiny] = useState(false);
  const [isBlowing, setIsBlowing] = useState(false);

  const visibleSteps = OPENING_STEPS.slice(0, stepIndex + 1);

  const handleBlowAndAccept = () => {
    if (isBlowing) return;
    setIsBlowing(true);
    window.setTimeout(() => {
      onAccept();
    }, 640);
  };

  const handleDecline = (idx: number) => {
    if (isBlowing) return;
    if (idx < OPENING_STEPS.length - 1) {
      setStepIndex(idx + 1);
    } else {
      // On final dialog, clicking tiny decline playfully shakes & nudges user toward Ok
      setNudgeTiny(true);
      window.setTimeout(() => setNudgeTiny(false), 360);
    }
  };

  return (
    <motion.section
      className="opening-stage"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.42, ease: 'easeOut' }}
      aria-label="Birthday invitation dialog"
    >
      <div className="opening-stack" data-stack-depth={visibleSteps.length}>
        {visibleSteps.map((step, idx) => {
          const isTop = idx === visibleSteps.length - 1;
          // Center the stack visually while preserving classic cascading +X/+Y offset
          const offsetPx = (idx - (visibleSteps.length - 1) * 0.5) * 28;

          return (
            <motion.div
              key={step.id}
              className={`retro-popup ${isTop ? 'retro-popup--active' : 'retro-popup--behind'}`}
              style={{
                zIndex: idx + 1,
                left: `${offsetPx}px`,
                top: `${offsetPx}px`,
              }}
              initial={idx === 0 ? { opacity: 0, scale: 0.96 } : { opacity: 0, scale: 0.94, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              aria-hidden={!isTop}
            >
              {/* Classic brown titlebar with square _ and X buttons */}
              <div className="retro-popup-bar">
                <div className="retro-popup-chrome">
                  <button
                    type="button"
                    className="retro-popup-chrome-btn"
                    tabIndex={isTop ? 0 : -1}
                    onClick={() => handleDecline(idx)}
                    aria-label="Minimize dialog"
                  >
                    <span className="chrome-glyph-min" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="retro-popup-chrome-btn"
                    tabIndex={isTop ? 0 : -1}
                    onClick={() => handleDecline(idx)}
                    aria-label="Close dialog"
                  >
                    <span className="chrome-glyph-close" aria-hidden="true">×</span>
                  </button>
                </div>
              </div>

              {/* Dialog content */}
              <div className="retro-popup-body">
                <div className="retro-popup-upper">
                  <button
                    type="button"
                    className="retro-popup-cake"
                    tabIndex={isTop ? 0 : -1}
                    onClick={handleBlowAndAccept}
                    aria-label="Blow out the birthday candle"
                    title="Click to blow out the candle"
                  >
                    <PixelCake size="100%" blown={isBlowing} />
                  </button>
                  <div className="retro-popup-copy">
                    {isBlowing && isTop ? (
                      <>
                        <p>make a wish...</p>
                        <p>happy birthday!</p>
                      </>
                    ) : (
                      <>
                        <p>{step.lines[0]}</p>
                        <p>{step.lines[1]}</p>
                      </>
                    )}
                  </div>
                </div>

                <div
                  className={`retro-popup-actions ${step.giantAccept ? 'retro-popup-actions--giant' : ''}`}
                >
                  <motion.button
                    type="button"
                    className={`retro-dialog-btn ${step.giantAccept ? 'retro-dialog-btn--giant' : ''}`}
                    tabIndex={isTop ? 0 : -1}
                    onClick={handleBlowAndAccept}
                    disabled={isBlowing}
                    animate={nudgeTiny && step.giantAccept ? { scale: [1, 1.06, 1] } : {}}
                    transition={{ duration: 0.3 }}
                  >
                    {step.acceptLabel}
                  </motion.button>

                  {step.giantAccept ? (
                    <motion.button
                      type="button"
                      className="retro-dialog-btn-tiny"
                      tabIndex={isTop ? 0 : -1}
                      onClick={() => handleDecline(idx)}
                      animate={nudgeTiny ? { x: [0, 5, -5, 3, 0] } : {}}
                      transition={{ duration: 0.32 }}
                      aria-label="Decline (tiny button)"
                      title="Give me a chance!"
                    >
                      <span className="sr-only">{step.declineLabel}</span>
                    </motion.button>
                  ) : (
                    <button
                      type="button"
                      className="retro-dialog-btn"
                      tabIndex={isTop ? 0 : -1}
                      onClick={() => handleDecline(idx)}
                    >
                      {step.declineLabel}
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.section>
  );
};
