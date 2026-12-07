import React, { useEffect, useState } from 'react';
import { RetroModal } from '../RetroModal';
import { PLAYLIST_META } from '../../data/experienceContent';
import { audioManager } from '../../lib/audioPlayer';
import { PixelVinyl } from '../pixels/PixelVinyl';

interface MusicModalProps {
  onClose: () => void;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

/**
 * Modal 1:
 * Spotify-styled green playlist card ("You're beautiful" by foryoumydarling)
 * with live MP3 playback, clickable progress bar, and spinning pixel vinyl.
 * Starting any track pauses ambient background music in-place; closing this
 * modal stops the playlist track and seamlessly resumes ambient music.
 */
export const MusicModal: React.FC<MusicModalProps> = ({ onClose }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [savedToast, setSavedToast] = useState(false);
  const [introSpin, setIntroSpin] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [trackDuration, setTrackDuration] = useState(0);

  const currentTrack = PLAYLIST_META.tracks[activeIndex];
  const displayDuration = trackDuration > 0 ? trackDuration : currentTrack.durationSec;
  const progressPct =
    displayDuration > 0 ? Math.min(100, (currentTime / displayDuration) * 100) : 0;

  useEffect(() => {
    const timer = window.setTimeout(() => setIntroSpin(false), 680);
    const unsub = audioManager.subscribeTrackProgress(({ currentTime: ct, duration }) => {
      setCurrentTime(ct);
      setTrackDuration(duration);
    });

    return () => {
      window.clearTimeout(timer);
      unsub();
      // Stop playlist song and seamlessly resume Pink Sweat$ - At My Worst where it left off
      audioManager.stopTrackAndResumeBg();
    };
  }, []);

  const startTrack = (index: number) => {
    const safeIdx = (index + PLAYLIST_META.tracks.length) % PLAYLIST_META.tracks.length;
    setActiveIndex(safeIdx);
    setIsPlaying(true);
    audioManager.playTrack(PLAYLIST_META.tracks[safeIdx], () => {
      startTrack(safeIdx + 1);
    });
  };

  const togglePlay = () => {
    if (isPlaying) {
      audioManager.pauseTrack();
      setIsPlaying(false);
    } else {
      setIsPlaying(true);
      audioManager.playTrack(currentTrack, () => {
        startTrack(activeIndex + 1);
      });
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextTime = Number(e.target.value);
    if (!isPlaying && currentTime === 0) {
      // Ensure audio element is loaded for the selected track before seeking
      audioManager.playTrack(currentTrack, () => startTrack(activeIndex + 1));
      setIsPlaying(true);
    }
    audioManager.seekTrack(nextTime);
    setCurrentTime(nextTime);
  };

  const handleSave = () => {
    setSavedToast(true);
    window.setTimeout(() => setSavedToast(false), 1800);
  };

  return (
    <RetroModal title="You're beautiful playlist" onClose={onClose} className="modal-music">
      <div className="music-split">
        {/* Left Panel: Spotify-styled green playlist card */}
        <div className="spotify-card">
          <div className="spotify-card-header">
            <img
              src={PLAYLIST_META.coverUrl}
              alt="You're beautiful playlist cover"
              className="spotify-cover"
            />

            <div className="spotify-meta">
              <div className="spotify-title-row">
                <h2 className="spotify-title">{PLAYLIST_META.title}</h2>
                <svg
                  className="spotify-mark"
                  viewBox="0 0 24 24"
                  width="20"
                  height="20"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="11" fill="#ffffff" />
                  <path
                    d="M7 9.6c3.3-1 7.2-.8 10.2.7M7.8 12.8c2.7-.8 5.9-.6 8.3.6M8.5 15.8c2.2-.6 4.7-.5 6.7.5"
                    stroke="#135d1e"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    fill="none"
                  />
                </svg>
              </div>

              <div className="spotify-author-row">
                <span className="spotify-preview-pill">Preview</span>
                <span className="spotify-author">{PLAYLIST_META.author}</span>
              </div>

              <button type="button" className="spotify-save-btn" onClick={handleSave}>
                <span className="spotify-save-icon" aria-hidden="true">
                  {savedToast ? '✓' : '+'}
                </span>
                <span>{savedToast ? 'Saved to favorites' : 'Save on Spotify'}</span>
              </button>

              <div className="spotify-transport">
                <button
                  type="button"
                  className="spotify-ctrl-btn"
                  onClick={() => startTrack(activeIndex - 1)}
                  aria-label="Previous track"
                >
                  <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true">
                    <path d="M3 3h1.8v10H3V3zm2.6 5 7.4 5V3L5.6 8z" />
                  </svg>
                </button>
                <button
                  type="button"
                  className="spotify-ctrl-btn"
                  onClick={() => startTrack(activeIndex + 1)}
                  aria-label="Next track"
                >
                  <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true">
                    <path d="M11.2 3H13v10h-1.8V3zM3 3l7.4 5L3 13V3z" />
                  </svg>
                </button>
                <span className="spotify-dots" aria-hidden="true">•••</span>

                <button
                  type="button"
                  className="spotify-play-btn"
                  onClick={togglePlay}
                  aria-label={isPlaying ? `Pause ${currentTrack.title}` : `Play ${currentTrack.title}`}
                >
                  {isPlaying ? (
                    <svg viewBox="0 0 16 16" width="16" height="16" fill="#0f4a17" aria-hidden="true">
                      <rect x="3.5" y="3" width="3.2" height="10" rx="0.6" />
                      <rect x="9.3" y="3" width="3.2" height="10" rx="0.6" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 16 16" width="16" height="16" fill="#0f4a17" aria-hidden="true">
                      <path d="M4.5 2.8 13.2 8l-8.7 5.2V2.8z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Live Seekable Track Progress Bar */}
          <div className="spotify-progress-row">
            <span className="spotify-time">{formatTime(currentTime)}</span>
            <input
              type="range"
              min={0}
              max={displayDuration}
              step={0.5}
              value={Math.min(currentTime, displayDuration)}
              onChange={handleSeek}
              className="spotify-progress-range"
              style={{ ['--progress-pct' as string]: `${progressPct}%` }}
              aria-label={`Seek position for ${currentTrack.title}`}
            />
            <span className="spotify-time">{currentTrack.duration}</span>
          </div>

          {/* Tracklist */}
          <ul className="spotify-tracklist" role="list">
            {PLAYLIST_META.tracks.map((track, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <li key={track.id} className="spotify-track-item">
                  <button
                    type="button"
                    className={`spotify-track-btn ${isCurrent ? 'spotify-track-btn--active' : ''}`}
                    onClick={() => (isCurrent && isPlaying ? togglePlay() : startTrack(idx))}
                  >
                    <span className="spotify-track-num" aria-hidden="true">
                      {isCurrent && isPlaying ? (
                        <span className="eq-bars">
                          <span />
                          <span />
                          <span />
                        </span>
                      ) : isCurrent ? (
                        '▶'
                      ) : (
                        track.number
                      )}
                    </span>
                    <span className="spotify-track-info">
                      <span className="spotify-track-title">{track.title}</span>
                      <span className="spotify-track-artist">{track.artist}</span>
                    </span>
                    <span className="spotify-track-dur">{track.duration}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Right Panel: Soft cream tile with spinning pixel-art vinyl record */}
        <div className="vinyl-stage-tile">
          <div
            className={`vinyl-disc-wrapper ${
              introSpin
                ? 'vinyl-disc-wrapper--burst'
                : isPlaying
                  ? 'vinyl-disc-wrapper--playing'
                  : 'vinyl-disc-wrapper--idle'
            }`}
          >
            <PixelVinyl size="100%" />
          </div>
        </div>
      </div>
    </RetroModal>
  );
};
