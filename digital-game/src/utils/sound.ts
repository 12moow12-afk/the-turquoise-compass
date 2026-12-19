import { AUDIO_MANIFEST } from '../data/audioManifest';

// Studio Neural MP3 Voiceover Engine + Warm Acoustic Web Audio SFX Engine
// Plays bundled Neural MP3s offline with zero robotic SAPI artifacts,
// plus warm filtered Santoor/ceramic/brass tactile sound effects.

class SoundManager {
  private ctx: AudioContext | null = null;
  private musicGain: GainNode | null = null;
  private activeAudio: HTMLAudioElement | null = null;
  private activeAudioResolve: ((played: boolean) => void) | null = null;
  private speechToken = 0;
  private ambientTimer: number | null = null;
  public sfxEnabled = true;
  public ttsEnabled = true;
  public musicEnabled = false;

  private getOrCreateContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        try {
          this.ctx = new AudioCtx();
        } catch {
          return null;
        }
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private ensureContext(): AudioContext | null {
    if (!this.sfxEnabled) return null;
    return this.getOrCreateContext();
  }

  private ensureMusicGain(ctx: AudioContext): GainNode {
    if (!this.musicGain) {
      this.musicGain = ctx.createGain();
      this.musicGain.gain.setValueAtTime(this.musicEnabled ? 1 : 0.0001, ctx.currentTime);
      this.musicGain.connect(ctx.destination);
    }
    return this.musicGain;
  }

  /** Warm filtered acoustic chime/pluck (like a soft hammered santoor string) */
  private playWarmNote(
    freq: number,
    duration: number,
    volume = 0.12,
    delay = 0,
    cutoff = 2200
  ) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime + delay;
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc1.type = 'triangle';
      osc2.type = 'sine';
      osc1.frequency.setValueAtTime(freq, now);
      // Slight double-course santoor shimmer
      osc2.frequency.setValueAtTime(freq * 1.003, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(cutoff, now);
      filter.frequency.exponentialRampToValueAtTime(Math.max(300, cutoff * 0.35), now + duration);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(volume, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + duration + 0.03);
      osc2.stop(now + duration + 0.03);
    } catch {
      // Ignore WebAudio scheduling errors on locked contexts
    }
  }

  /** Gentle carved-wood tactile tap */
  click() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(460, now);
      osc.frequency.exponentialRampToValueAtTime(190, now + 0.055);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.07);
    } catch {
      // Ignore audio errors
    }
  }

  /** Glazed ceramic tile placement chime */
  snap() {
    this.playWarmNote(587.33, 0.14, 0.09, 0, 2400); // D5
    this.playWarmNote(880.0, 0.18, 0.07, 0.035, 2600); // A5
  }

  /** Mechanical brass astrolabe detent tick */
  dialTurn() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(720, now);
      osc.frequency.exponentialRampToValueAtTime(260, now + 0.045);
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1100, now);
      filter.Q.setValueAtTime(2.5, now);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.06);
    } catch {
      // Ignore audio errors
    }
  }

  /** Multi-bounce wooden die roll across tabletop */
  diceRoll() {
    const taps = [
      { d: 0.0, f: 310, v: 0.08 },
      { d: 0.07, f: 380, v: 0.07 },
      { d: 0.15, f: 290, v: 0.06 },
      { d: 0.24, f: 420, v: 0.06 },
      { d: 0.34, f: 350, v: 0.05 },
    ];
    taps.forEach((t) => this.playWarmNote(t.f, 0.055, t.v, t.d, 1300));
  }

  /** Warm Santoor D-Major ascending arpeggio */
  success() {
    this.playWarmNote(293.66, 0.28, 0.1, 0, 2200); // D4
    this.playWarmNote(369.99, 0.28, 0.1, 0.08, 2300); // F#4
    this.playWarmNote(440.0, 0.34, 0.11, 0.16, 2500); // A4
    this.playWarmNote(587.33, 0.45, 0.12, 0.24, 2800); // D5
  }

  /** Shimmering Seal Restoration chord fanfare */
  sealUnlock() {
    const notes = [293.66, 440.0, 587.33, 739.99, 880.0, 1174.66];
    notes.forEach((n, idx) => {
      this.playWarmNote(n, 0.65, 0.11, idx * 0.085, 3200);
    });
  }

  /** Gentle muted wooden thud (never harsh sawtooth buzzer) */
  error() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(195, now);
      osc.frequency.exponentialRampToValueAtTime(125, now + 0.18);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.22);
    } catch {
      // Ignore audio errors
    }
  }

  private cleanupActiveAudio(resolveAsFalse = false) {
    const prevAudio = this.activeAudio;
    const prevResolve = this.activeAudioResolve;
    this.activeAudio = null;
    this.activeAudioResolve = null;

    if (prevAudio) {
      try {
        prevAudio.onended = null;
        prevAudio.onerror = null;
        prevAudio.pause();
        prevAudio.currentTime = 0;
      } catch {
        // Ignore cleanup errors
      }
    }
    if (resolveAsFalse && prevResolve) {
      prevResolve(false);
    }
  }

  private playMp3(url: string, token: number): Promise<boolean> {
    return new Promise((resolve) => {
      if (token !== this.speechToken || !this.ttsEnabled) {
        resolve(false);
        return;
      }

      let settled = false;
      const finish = (ok: boolean) => {
        if (settled) return;
        settled = true;
        if (this.activeAudio === audio) {
          this.activeAudio = null;
          this.activeAudioResolve = null;
        }
        audio.onended = null;
        audio.onerror = null;
        resolve(ok);
      };

      const audio = new Audio(url);
      this.activeAudio = audio;
      this.activeAudioResolve = finish;

      audio.onended = () => finish(token === this.speechToken);
      audio.onerror = () => finish(false);

      try {
        const p = audio.play();
        if (p && typeof p.catch === 'function') {
          p.catch(() => finish(false));
        }
      } catch {
        finish(false);
      }
    });
  }

  private fallbackBrowserSpeak(text: string, rate = 0.94, token = this.speechToken) {
    if (
      !this.ttsEnabled ||
      token !== this.speechToken ||
      typeof window === 'undefined' ||
      !('speechSynthesis' in window)
    ) {
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'en-US';
      utter.rate = rate;
      utter.pitch = 1.0;
      utter.volume = 0.85;
      const voices = window.speechSynthesis.getVoices();
      const preferred =
        voices.find((v) => v.lang.startsWith('en') && /Natural|Online|Neural/i.test(v.name)) ||
        voices.find((v) => v.name.includes('Google US English')) ||
        voices.find((v) => v.name.includes('Google UK English')) ||
        voices.find((v) => v.lang.startsWith('en-GB')) ||
        voices.find((v) => v.lang.startsWith('en'));
      if (preferred) utter.voice = preferred;
      window.speechSynthesis.speak(utter);
    } catch {
      // Ignore if speech synthesis is unavailable
    }
  }

  async speak(text: string, rate = 0.94) {
    if (!this.ttsEnabled || typeof window === 'undefined') return;
    this.stopSpeech();
    const token = this.speechToken;

    const cleanKey = text.trim();
    if (!cleanKey) return;

    const mp3Url = AUDIO_MANIFEST[cleanKey];
    if (mp3Url) {
      const played = await this.playMp3(mp3Url, token);
      if (played || token !== this.speechToken || !this.ttsEnabled) return;
    }
    this.fallbackBrowserSpeak(cleanKey, rate, token);
  }

  async speakSequence(texts: string[]) {
    if (!this.ttsEnabled || typeof window === 'undefined') return;
    this.stopSpeech();
    const token = this.speechToken;

    for (let i = 0; i < texts.length; i++) {
      if (token !== this.speechToken || !this.ttsEnabled) break;
      const part = texts[i].trim();
      if (!part) continue;

      const mp3Url = AUDIO_MANIFEST[part];
      if (mp3Url) {
        const ok = await this.playMp3(mp3Url, token);
        if (token !== this.speechToken || !this.ttsEnabled) break;
        if (!ok) {
          this.fallbackBrowserSpeak(texts.slice(i).join(' '), 0.94, token);
          break;
        }
      } else {
        this.fallbackBrowserSpeak(texts.slice(i).join(' '), 0.94, token);
        break;
      }
    }
  }

  private playAmbientNote(freq: number) {
    if (!this.musicEnabled || typeof window === 'undefined') return;
    const ctx = this.getOrCreateContext();
    if (!ctx) return;

    try {
      const master = this.ensureMusicGain(ctx);
      const now = ctx.currentTime;
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      // Soft warm hammered-string Santoor-like drone note
      osc1.type = 'sine';
      osc2.type = 'triangle';
      osc1.frequency.setValueAtTime(freq, now);
      osc2.frequency.setValueAtTime(freq * 1.002, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(920, now);
      filter.frequency.exponentialRampToValueAtTime(380, now + 3.2);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.024, now + 0.35);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.2);

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      gain.connect(master);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + 3.3);
      osc2.stop(now + 3.3);
    } catch {
      // Ignore ambient audio errors
    }
  }

  setMusicEnabled(enabled: boolean) {
    this.musicEnabled = enabled;
    if (this.ambientTimer !== null) {
      window.clearInterval(this.ambientTimer);
      this.ambientTimer = null;
    }

    const ctx = this.ctx;
    if (ctx && this.musicGain) {
      try {
        const now = ctx.currentTime;
        this.musicGain.gain.cancelScheduledValues(now);
        this.musicGain.gain.setValueAtTime(
          Math.max(0.0001, this.musicGain.gain.value),
          now
        );
        this.musicGain.gain.exponentialRampToValueAtTime(
          enabled ? 1.0 : 0.0001,
          now + (enabled ? 0.35 : 0.25)
        );
      } catch {
        // Ignore gain ramp error
      }
    }

    if (enabled && typeof window !== 'undefined') {
      const ctxReady = this.getOrCreateContext();
      if (ctxReady) {
        const master = this.ensureMusicGain(ctxReady);
        try {
          const now = ctxReady.currentTime;
          master.gain.cancelScheduledValues(now);
          master.gain.setValueAtTime(0.0001, now);
          master.gain.linearRampToValueAtTime(1.0, now + 0.4);
        } catch {
          // Ignore gain ramp error
        }
      }

      // Serene Persian Dastgah-inspired pentatonic notes (D4, E4, F#4, A4, B4, D5)
      const scale = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33];
      let step = 0;
      this.playAmbientNote(scale[0]);
      this.ambientTimer = window.setInterval(() => {
        step = (step + 1 + Math.floor(Math.random() * 2)) % scale.length;
        this.playAmbientNote(scale[step]);
      }, 2400);
    }
  }

  stopSpeech() {
    this.speechToken += 1;
    this.cleanupActiveAudio(true);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore cleanup errors
      }
    }
  }
}

export const sound = new SoundManager();
