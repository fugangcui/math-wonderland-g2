// Pure Web Audio API kid-friendly sound synthesizer (zero external audio dependencies)
class SoundEngine {
  private ctx: AudioContext | null = null;
  public enabled = true;

  private ensureContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playTone(freq: number, duration: number, type: OscillatorType = 'sine', volume = 0.14, delay = 0) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public click() {
    this.playTone(540, 0.06, 'triangle', 0.1);
  }

  public pop() {
    this.playTone(440, 0.06, 'sine', 0.11);
    this.playTone(660, 0.08, 'sine', 0.1, 0.04);
  }

  public coin() {
    this.playTone(987.77, 0.08, 'sine', 0.12);
    this.playTone(1318.5, 0.18, 'sine', 0.12, 0.06);
  }

  public saw() {
    this.playTone(220, 0.07, 'sawtooth', 0.06);
    this.playTone(300, 0.09, 'sawtooth', 0.05, 0.06);
  }

  public correct() {
    // Cheerful pentatonic chime: C5 - E5 - G5 - C6
    this.playTone(523.25, 0.12, 'triangle', 0.15, 0);
    this.playTone(659.25, 0.12, 'triangle', 0.15, 0.08);
    this.playTone(783.99, 0.14, 'triangle', 0.16, 0.16);
    this.playTone(1046.5, 0.25, 'sine', 0.15, 0.24);
  }

  public encourage() {
    // Gentle warm two-note nudge (never harsh buzz!)
    this.playTone(392, 0.14, 'sine', 0.11, 0);
    this.playTone(349.23, 0.18, 'sine', 0.1, 0.12);
  }

  public fanfare() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 987.77, 1046.5];
    const times = [0, 0.09, 0.18, 0.28, 0.42, 0.54];
    notes.forEach((n, i) => {
      this.playTone(n, i === notes.length - 1 ? 0.45 : 0.14, 'triangle', 0.16, times[i]);
    });
  }
}

export const sound = new SoundEngine();
