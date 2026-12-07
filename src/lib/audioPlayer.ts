import type { PlaylistTrack } from '../data/experienceContent';

export interface BgAudioState {
  isPlaying: boolean;
  userMuted: boolean;
  pausedForModal: boolean;
}

export interface TrackProgressState {
  currentTime: number;
  duration: number;
}

type BgListener = (state: BgAudioState) => void;
type ProgressListener = (state: TrackProgressState) => void;

/**
 * Dual-channel HTML5 Audio Manager:
 * - Channel 1 (Ambient Background): Loops "Pink Sweat$ - At My Worst" from page entry
 *   (with automatic first-gesture unlock when browser autoplay policy requires interaction).
 * - Channel 2 (Music Modal Playlist): Plays the 3 playlist tracks. Starting any playlist
 *   track pauses Channel 1 in-place (preserving exact currentTime). Closing MusicModal
 *   stops Channel 2 and seamlessly resumes Channel 1 right where it left off.
 */
class ExperienceAudioManager {
  private bgAudio: HTMLAudioElement | null = null;
  private bgSrc: string | null = null;
  private bgUserMuted = false;
  private bgPausedForModal = false;
  private bgPlaying = false;
  private unlockBound = false;
  private bgListeners = new Set<BgListener>();

  private trackAudio: HTMLAudioElement | null = null;
  private activeTrackId: string | null = null;
  private onTrackEnded: (() => void) | null = null;
  private progressListeners = new Set<ProgressListener>();

  private emitBg() {
    const snapshot: BgAudioState = {
      isPlaying: this.bgPlaying,
      userMuted: this.bgUserMuted,
      pausedForModal: this.bgPausedForModal,
    };
    this.bgListeners.forEach((fn) => fn(snapshot));
  }

  private emitProgress() {
    const snapshot: TrackProgressState = {
      currentTime: this.trackAudio?.currentTime ?? 0,
      duration:
        this.trackAudio && Number.isFinite(this.trackAudio.duration)
          ? this.trackAudio.duration
          : 0,
    };
    this.progressListeners.forEach((fn) => fn(snapshot));
  }

  public subscribeBg(listener: BgListener): () => void {
    this.bgListeners.add(listener);
    listener({
      isPlaying: this.bgPlaying,
      userMuted: this.bgUserMuted,
      pausedForModal: this.bgPausedForModal,
    });
    return () => {
      this.bgListeners.delete(listener);
    };
  }

  public subscribeTrackProgress(listener: ProgressListener): () => void {
    this.progressListeners.add(listener);
    this.emitProgress();
    return () => {
      this.progressListeners.delete(listener);
    };
  }

  private ensureBgAudio(src: string): HTMLAudioElement | null {
    if (typeof window === 'undefined') return null;
    if (!this.bgAudio) {
      const audio = new Audio(src);
      audio.loop = true;
      audio.volume = 0.58;
      audio.preload = 'auto';
      audio.addEventListener('play', () => {
        this.bgPlaying = true;
        this.emitBg();
      });
      audio.addEventListener('pause', () => {
        this.bgPlaying = false;
        this.emitBg();
      });
      this.bgAudio = audio;
      this.bgSrc = src;
    } else if (this.bgSrc !== src) {
      this.bgAudio.src = src;
      this.bgSrc = src;
    }
    return this.bgAudio;
  }

  private bindUnlockGesture() {
    if (typeof window === 'undefined' || this.unlockBound) return;
    this.unlockBound = true;

    const unlock = () => {
      window.removeEventListener('pointerdown', unlock, true);
      window.removeEventListener('keydown', unlock, true);
      this.unlockBound = false;

      if (!this.bgUserMuted && !this.bgPausedForModal && this.bgAudio && this.bgAudio.paused) {
        this.bgAudio.play().catch(() => {
          // Still blocked in headless or restricted contexts; mini-player lets user start manually.
        });
      }
    };

    window.addEventListener('pointerdown', unlock, true);
    window.addEventListener('keydown', unlock, true);
  }

  public initBackground(src: string) {
    const audio = this.ensureBgAudio(src);
    if (!audio || this.bgUserMuted || this.bgPausedForModal) return;

    const p = audio.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
        // Browser blocked autoplay before user gesture — arm automatic first-interaction unlock.
        this.bindUnlockGesture();
      });
    }
  }

  public toggleBackground() {
    const audio = this.bgAudio;
    if (!audio) return;

    if (!audio.paused) {
      this.bgUserMuted = true;
      audio.pause();
      this.emitBg();
    } else {
      this.bgUserMuted = false;
      this.bgPausedForModal = false;
      audio.play().catch(() => {
        // ignore
      });
      this.emitBg();
    }
  }

  public pauseBackgroundForModal() {
    this.bgPausedForModal = true;
    if (this.bgAudio && !this.bgAudio.paused) {
      // Preserve exact currentTime so it resumes seamlessly after closing MusicModal!
      this.bgAudio.pause();
    }
    this.emitBg();
  }

  public resumeBackgroundAfterModal() {
    if (!this.bgPausedForModal) return;
    this.bgPausedForModal = false;

    if (!this.bgUserMuted && this.bgAudio) {
      this.bgAudio.play().catch(() => {
        this.bindUnlockGesture();
      });
    }
    this.emitBg();
  }

  private ensureTrackAudio(): HTMLAudioElement | null {
    if (typeof window === 'undefined') return null;
    if (!this.trackAudio) {
      const audio = new Audio();
      audio.preload = 'metadata';
      audio.volume = 0.85;
      audio.addEventListener('timeupdate', () => this.emitProgress());
      audio.addEventListener('loadedmetadata', () => this.emitProgress());
      audio.addEventListener('ended', () => {
        this.onTrackEnded?.();
      });
      this.trackAudio = audio;
    }
    return this.trackAudio;
  }

  public playTrack(track: PlaylistTrack, onEnded?: () => void) {
    this.pauseBackgroundForModal();
    const audio = this.ensureTrackAudio();
    if (!audio) return;

    this.onTrackEnded = onEnded ?? null;

    if (this.activeTrackId !== track.id) {
      this.activeTrackId = track.id;
      audio.src = track.audioUrl;
      audio.currentTime = 0;
    }

    const p = audio.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
        // ignore headless / autoplay errors
      });
    }
    this.emitProgress();
  }

  public pauseTrack() {
    if (this.trackAudio) {
      this.trackAudio.pause();
    }
  }

  public seekTrack(timeSec: number) {
    if (!this.trackAudio) return;
    const max = Number.isFinite(this.trackAudio.duration) ? this.trackAudio.duration : 0;
    if (max > 0) {
      this.trackAudio.currentTime = Math.max(0, Math.min(timeSec, max));
      this.emitProgress();
    }
  }

  public stopTrackAndResumeBg() {
    if (this.trackAudio) {
      this.trackAudio.pause();
      this.trackAudio.currentTime = 0;
    }
    this.activeTrackId = null;
    this.onTrackEnded = null;
    this.emitProgress();
    this.resumeBackgroundAfterModal();
  }
}

export const audioManager = new ExperienceAudioManager();
