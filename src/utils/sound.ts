// Subtle synthesized winter music-box chime using Web Audio API (zero external audio files needed)
class FestiveAudio {
  private ctx: AudioContext | null = null;
  private intervalId: number | null = null;
  private isPlaying = false;
  private noteIndex = 0;

  // Soft celesta-like progression inspired by winter carols (C major / A minor warm voicings)
  private readonly notes = [
    523.25, 659.25, 783.99, 659.25, // C5 E5 G5 E5
    587.33, 698.46, 880.0, 698.46,  // D5 F5 A5 F5
    493.88, 659.25, 783.99, 987.77, // B4 E5 G5 B5
    523.25, 659.25, 783.99, 1046.5, // C5 E5 G5 C6
  ];

  private playBellNote(freq: number, duration = 1.6, volume = 0.035) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const oscOver = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    // Gentle harmonic shimmer
    oscOver.type = 'triangle';
    oscOver.frequency.setValueAtTime(freq * 2, now);

    const overGain = this.ctx.createGain();
    overGain.gain.setValueAtTime(volume * 0.18, now);
    overGain.gain.exponentialRampToValueAtTime(0.0001, now + duration * 0.6);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    oscOver.connect(overGain);
    overGain.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    oscOver.start(now);
    osc.stop(now + duration);
    oscOver.stop(now + duration);
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    this.start();
    return true;
  }

  public start() {
    if (this.isPlaying) return;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    this.isPlaying = true;
    this.playBellNote(this.notes[this.noteIndex % this.notes.length]);
    this.noteIndex++;

    this.intervalId = window.setInterval(() => {
      if (!this.isPlaying) return;
      this.playBellNote(this.notes[this.noteIndex % this.notes.length]);
      this.noteIndex++;
    }, 680);
  }

  public playRevealChime() {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    const chord = [523.25, 659.25, 783.99, 1046.5];
    chord.forEach((freq, idx) => {
      setTimeout(() => this.playBellNote(freq, 2.2, 0.05), idx * 90);
    });
  }

  public stop() {
    this.isPlaying = false;
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }
}

export const festiveAudio = new FestiveAudio();
