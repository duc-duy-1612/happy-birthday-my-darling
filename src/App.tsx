import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BG_MUSIC_META, type ModalId, type SceneId } from './data/experienceContent';
import { audioManager, type BgAudioState } from './lib/audioPlayer';
import { PastelForestBg } from './components/PastelForestBg';
import { OpeningGate } from './components/OpeningGate';
import { HeroGreeting } from './components/HeroGreeting';
import { DesktopHub } from './components/DesktopHub';
import { MusicModal } from './components/modals/MusicModal';
import { SeasonsModal } from './components/modals/SeasonsModal';
import { LetterModal } from './components/modals/LetterModal';
import { SurpriseModal } from './components/modals/SurpriseModal';

export const App: React.FC = () => {
  const [scene, setScene] = useState<SceneId>('opening');
  const [activeModal, setActiveModal] = useState<ModalId | null>(null);
  const [visitedModals, setVisitedModals] = useState<Set<ModalId>>(() => new Set());
  const [hubEntranceKey, setHubEntranceKey] = useState(0);
  const [isFinale, setIsFinale] = useState(false);
  const [finaleGlow, setFinaleGlow] = useState(false);
  const [liveStatus, setLiveStatus] = useState('Birthday invitation popup opened.');
  const [bgState, setBgState] = useState<BgAudioState>({
    isPlaying: false,
    userMuted: false,
    pausedForModal: false,
  });

  // Start ambient background song ("Pink Sweat$ - At My Worst") immediately on link open
  // (or automatically on the very first tap/key gesture if browser blocks autoplay).
  useEffect(() => {
    const unsub = audioManager.subscribeBg(setBgState);
    audioManager.initBackground(BG_MUSIC_META.audioUrl);
    return unsub;
  }, []);

  const handleAcceptOpening = useCallback(() => {
    setIsFinale(false);
    setScene('greeting');
    setLiveStatus('Happy birthday, darling! Greeting screen opened.');
  }, []);

  const handleEnterHub = useCallback(() => {
    setScene('hub');
    setHubEntranceKey((k) => k + 1);
    setLiveStatus('Birthday gifts desktop opened. Choose one of four pixel icons.');
  }, []);

  const handleOpenModal = useCallback((modal: ModalId) => {
    setActiveModal(modal);
    setVisitedModals((prev) => {
      if (prev.has(modal)) return prev;
      const next = new Set(prev);
      next.add(modal);
      return next;
    });
    const labels: Record<ModalId, string> = {
      music: "Music player opened: You're beautiful playlist.",
      seasons: 'Photo scrapbook opened: your Seasons.',
      letter: 'Birthday letter opened.',
      surprise: 'Birthday portrait and wishes opened.',
    };
    setLiveStatus(labels[modal]);
  }, []);

  const handleCloseModal = useCallback(() => {
    const closing = activeModal;
    setActiveModal(null);

    if (closing === 'surprise') {
      setFinaleGlow(true);
      setIsFinale(true);
      setScene('greeting');
      setLiveStatus('Returned to happy birthday, darling! finale greeting.');
      window.setTimeout(() => setFinaleGlow(false), 620);
      return;
    }

    setHubEntranceKey((k) => k + 1);
    setLiveStatus('Returned to birthday gifts desktop.');
  }, [activeModal]);

  const handleReplayOpening = useCallback(() => {
    setActiveModal(null);
    setIsFinale(false);
    setScene('opening');
    setLiveStatus('Replaying birthday invitation popup.');
  }, []);

  const showForest = scene !== 'opening';

  return (
    <main className="app-viewport">
      {/* Screen-reader live region for scene & modal transitions */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {liveStatus}
      </div>

      {/* Persistent Pastel Pixel Forest Backdrop once user passes the Opening Gate */}
      <AnimatePresence>
        {showForest && (
          <motion.div
            key="forest-layer"
            className="forest-layer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          >
            <PastelForestBg />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Warm cream-white dissolve glow when closing Modal 4 into Finale */}
      <AnimatePresence>
        {finaleGlow && (
          <motion.div
            className="finale-glow-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.78, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* Active Scene */}
      <AnimatePresence mode="wait">
        {scene === 'opening' && (
          <OpeningGate key="opening" onAccept={handleAcceptOpening} />
        )}

        {scene === 'greeting' && (
          <HeroGreeting
            key={isFinale ? 'greeting-finale' : 'greeting-intro'}
            isFinale={isFinale}
            onContinue={handleEnterHub}
          />
        )}

        {scene === 'hub' && !activeModal && (
          <DesktopHub
            key="hub"
            entranceKey={hubEntranceKey}
            visitedModals={visitedModals}
            onOpenModal={handleOpenModal}
          />
        )}
      </AnimatePresence>

      {/* Active Modal Overlay */}
      <AnimatePresence>
        {activeModal === 'music' && <MusicModal key="music-modal" onClose={handleCloseModal} />}
        {activeModal === 'seasons' && <SeasonsModal key="seasons-modal" onClose={handleCloseModal} />}
        {activeModal === 'letter' && <LetterModal key="letter-modal" onClose={handleCloseModal} />}
        {activeModal === 'surprise' && <SurpriseModal key="surprise-modal" onClose={handleCloseModal} />}
      </AnimatePresence>

      {/* Discreet ambient background music mini-player pill (hidden while MusicModal is open) */}
      {activeModal !== 'music' && (
        <button
          type="button"
          className={`ambient-music-pill ${bgState.isPlaying ? 'ambient-music-pill--playing' : ''}`}
          onClick={() => audioManager.toggleBackground()}
          aria-label={
            bgState.isPlaying
              ? `Pause background music: ${BG_MUSIC_META.title} by ${BG_MUSIC_META.artist}`
              : `Play background music: ${BG_MUSIC_META.title} by ${BG_MUSIC_META.artist}`
          }
          title={bgState.isPlaying ? 'Pause background music' : 'Play background music'}
        >
          <span className="ambient-disc" aria-hidden="true" />
          <span className="ambient-label">
            {BG_MUSIC_META.title} · {BG_MUSIC_META.artist}
          </span>
          <span className="ambient-toggle-icon" aria-hidden="true">
            {bgState.isPlaying ? '❚❚' : '▶'}
          </span>
        </button>
      )}

      {/* Discreet corner replay control on Finale so user can revisit Opening Gate */}
      {scene === 'greeting' && isFinale && !activeModal && (
        <button
          type="button"
          className="subtle-replay-btn"
          onClick={handleReplayOpening}
          aria-label="Replay birthday surprise from the beginning"
        >
          replay
        </button>
      )}
    </main>
  );
};
