import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RetroModal } from '../RetroModal';
import { SEASON_PHOTOS, type SeasonPhoto } from '../../data/experienceContent';

interface SeasonsModalProps {
  onClose: () => void;
}

/**
 * Modal 2 (00:13.6 - 00:15.7):
 * "your Seasons" asymmetric scrapbook of 7 scalloped postage-stamp photos
 * with staggered blur-to-sharp reveal and "cheers to every / version of you" caption.
 */
export const SeasonsModal: React.FC<SeasonsModalProps> = ({ onClose }) => {
  const [lightboxPhoto, setLightboxPhoto] = useState<SeasonPhoto | null>(null);

  return (
    <RetroModal title="your Seasons photo scrapbook" onClose={onClose} className="modal-seasons">
      <div className="seasons-canvas">
        {/* Top-right header matching reference crop_15_1s.png */}
        <header className="seasons-header">
          <span className="seasons-header-sub">your</span>
          <h2 className="seasons-header-main">Seasons</h2>
        </header>

        {/* 7 Postage-stamp photos positioned faithfully to the reference editorial layout */}
        <div className="seasons-grid">
          {SEASON_PHOTOS.map((photo, index) => (
            <motion.button
              key={photo.id}
              type="button"
              className={`stamp-frame ${photo.slotClass}`}
              initial={{ opacity: 0, filter: 'blur(11px)', scale: 0.95 }}
              animate={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
              transition={{
                duration: 0.46,
                delay: 0.08 + index * 0.09,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ scale: 1.04, zIndex: 8 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setLightboxPhoto(photo)}
              aria-label={`View memory photo: ${photo.alt}`}
            >
              <span className="stamp-photo-box">
                <img src={photo.src} alt={photo.alt} className="stamp-photo-img" />
              </span>
            </motion.button>
          ))}
        </div>

        {/* Bottom-left mono caption matching reference layout */}
        <p className="seasons-caption">
          <span>cheers to every</span>
          <span className="seasons-caption-indent">version of you</span>
        </p>

        {/* Optional click-to-inspect photo preview */}
        <AnimatePresence>
          {lightboxPhoto && (
            <motion.div
              className="seasons-lightbox"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxPhoto(null)}
            >
              <motion.div
                className="seasons-lightbox-card stamp-frame"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.94, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
              >
                <span className="stamp-photo-box seasons-lightbox-photo-box">
                  <img
                    src={lightboxPhoto.src}
                    alt={lightboxPhoto.alt}
                    className={
                      lightboxPhoto.id === 's4'
                        ? 'seasons-lightbox-img seasons-lightbox-img--contain'
                        : 'seasons-lightbox-img'
                    }
                  />
                </span>
                <p className="seasons-lightbox-caption">{lightboxPhoto.caption}</p>
                <button
                  type="button"
                  className="seasons-lightbox-close"
                  onClick={() => setLightboxPhoto(null)}
                  aria-label="Close photo preview"
                >
                  ×
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </RetroModal>
  );
};
