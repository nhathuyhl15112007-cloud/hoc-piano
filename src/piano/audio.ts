import { NOTE_MAP } from './data/notes';

export class PianoAudioEngine {
  private ctx: AudioContext | null = null;
  public muted = false;
  public tone: 'warm' | 'bright' = 'warm';
  public sustain = false;
  public transpose = 0;

  private ensureCtx() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public playFreq(freq: number, duration = 1.15, velocity = 0.45) {
    if (this.muted) return;
    this.ensureCtx();
    if (!this.ctx) return;
    const effDuration = this.sustain ? Math.max(duration * 2.1, 2.2) : duration;
    const now = this.ctx.currentTime;

    const master = this.ctx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.gain.exponentialRampToValueAtTime(velocity, now + 0.015);
    master.gain.exponentialRampToValueAtTime(velocity * 0.35, now + 0.25);
    master.gain.exponentialRampToValueAtTime(0.0001, now + effDuration);

    const partials: Array<{ mult: number; type: OscillatorType; gain: number }> =
      this.tone === 'warm'
        ? [
            { mult: 1, type: 'triangle', gain: 0.72 },
            { mult: 2, type: 'sine', gain: 0.22 },
            { mult: 3, type: 'sine', gain: 0.06 }
          ]
        : [
            { mult: 1, type: 'triangle', gain: 0.55 },
            { mult: 2, type: 'triangle', gain: 0.28 },
            { mult: 3, type: 'sine', gain: 0.14 },
            { mult: 4, type: 'sine', gain: 0.05 }
          ];

    partials.forEach((p) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = p.type;
      osc.frequency.setValueAtTime(freq * p.mult, now);
      g.gain.setValueAtTime(p.gain, now);
      osc.connect(g);
      g.connect(master);
      osc.start(now);
      osc.stop(now + effDuration + 0.05);
    });

    master.connect(this.ctx.destination);
  }

  public playNote(noteId: string, duration = 1.15, velocity = 0.45) {
    const note = NOTE_MAP[noteId];
    if (!note) return;
    const factor = Math.pow(2, this.transpose / 12);
    this.playFreq(note.freq * factor, duration, velocity);
  }

  public playClick(isStrong = false) {
    if (this.muted) return;
    this.ensureCtx();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(isStrong ? 1050 : 720, now);
    osc.frequency.exponentialRampToValueAtTime(isStrong ? 520 : 380, now + 0.045);
    g.gain.setValueAtTime(isStrong ? 0.35 : 0.18, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
    osc.connect(g);
    g.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.07);
  }
}

export const pianoAudio = new PianoAudioEngine();
