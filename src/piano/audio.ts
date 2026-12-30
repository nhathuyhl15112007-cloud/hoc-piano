import { NOTE_MAP } from './data/notes';

const SALAMANDER_BASE = 'https://tonejs.github.io/audio/salamander/';
// 13 anchor samples covering C3..C6 (every minor 3rd = max ±1 semitone pitch shift -> crystal clear Grand Piano)
const ANCHOR_SAMPLES: Array<{ note: string; midi: number; file: string }> = [
  { note: 'C3',  midi: 48, file: 'C3.mp3' },
  { note: 'D#3', midi: 51, file: 'Ds3.mp3' },
  { note: 'F#3', midi: 54, file: 'Fs3.mp3' },
  { note: 'A3',  midi: 57, file: 'A3.mp3' },
  { note: 'C4',  midi: 60, file: 'C4.mp3' },
  { note: 'D#4', midi: 63, file: 'Ds4.mp3' },
  { note: 'F#4', midi: 66, file: 'Fs4.mp3' },
  { note: 'A4',  midi: 69, file: 'A4.mp3' },
  { note: 'C5',  midi: 72, file: 'C5.mp3' },
  { note: 'D#5', midi: 75, file: 'Ds5.mp3' },
  { note: 'F#5', midi: 78, file: 'Fs5.mp3' },
  { note: 'A5',  midi: 81, file: 'A5.mp3' },
  { note: 'C6',  midi: 84, file: 'C6.mp3' }
];

const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

function noteIdToMidi(noteId: string): number {
  const m = /^([A-G]#?)(\d)$/.exec(noteId);
  if (!m) return 60;
  const semi = NOTE_NAMES.indexOf(m[1]);
  const oct = parseInt(m[2], 10);
  return (oct + 1) * 12 + semi;
}

export class PianoAudioEngine {
  private ctx: AudioContext | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private reverbNode: ConvolverNode | null = null;
  private reverbGain: GainNode | null = null;
  private buffers = new Map<number, AudioBuffer>();
  private loadingStarted = false;

  public muted = false;
  public tone: 'warm' | 'bright' = 'warm';
  public sustain = false;
  public transpose = 0;

  private ensureCtx() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();

      // Master compressor prevents clipping when playing rich 2-hand chords
      this.compressor = this.ctx.createDynamicsCompressor();
      this.compressor.threshold.value = -14;
      this.compressor.knee.value = 18;
      this.compressor.ratio.value = 4;
      this.compressor.attack.value = 0.003;
      this.compressor.release.value = 0.2;
      this.compressor.connect(this.ctx.destination);

      // Subtle Concert Hall Impulse Reverb
      this.reverbNode = this.ctx.createConvolver();
      this.reverbNode.buffer = this.createHallImpulse(this.ctx, 1.5, 2.6);
      this.reverbGain = this.ctx.createGain();
      this.reverbGain.gain.value = 0.18;
      this.reverbNode.connect(this.reverbGain);
      this.reverbGain.connect(this.compressor);
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    if (!this.loadingStarted) {
      this.loadingStarted = true;
      this.preloadGrandPianoSamples();
    }
  }

  private createHallImpulse(ctx: AudioContext, duration: number, decay: number): AudioBuffer {
    const rate = ctx.sampleRate;
    const length = Math.floor(rate * duration);
    const impulse = ctx.createBuffer(2, length, rate);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      for (let i = 0; i < length; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, decay);
      }
    }
    return impulse;
  }

  private async preloadGrandPianoSamples() {
    if (!this.ctx) return;
    await Promise.all(
      ANCHOR_SAMPLES.map(async (item) => {
        try {
          const res = await fetch(SALAMANDER_BASE + item.file);
          if (!res.ok || !this.ctx) return;
          const arr = await res.arrayBuffer();
          const decoded = await this.ctx.decodeAudioData(arr);
          this.buffers.set(item.midi, decoded);
        } catch {
          // Offline or blocked CDN -> seamlessly falls back to physical-modeling piano
        }
      })
    );
  }

  private findNearestSample(targetMidi: number): { midi: number; buffer: AudioBuffer } | null {
    if (this.buffers.size === 0) return null;
    let bestMidi = -1;
    let bestDist = Infinity;
    this.buffers.forEach((_buf, midi) => {
      const dist = Math.abs(midi - targetMidi);
      if (dist < bestDist) {
        bestDist = dist;
        bestMidi = midi;
      }
    });
    const buffer = this.buffers.get(bestMidi);
    return buffer ? { midi: bestMidi, buffer } : null;
  }

  public playNote(noteId: string, duration = 1.6, velocity = 0.72) {
    if (this.muted) return;
    const note = NOTE_MAP[noteId];
    if (!note) return;

    this.ensureCtx();
    if (!this.ctx || !this.compressor) return;

    const targetMidi = noteIdToMidi(noteId) + this.transpose;
    const sample = this.findNearestSample(targetMidi);

    if (sample) {
      const now = this.ctx.currentTime;
      const effDuration = this.sustain ? Math.max(duration * 2.2, 3.2) : Math.max(duration, 1.4);

      const src = this.ctx.createBufferSource();
      src.buffer = sample.buffer;
      src.playbackRate.value = Math.pow(2, (targetMidi - sample.midi) / 12);

      // Tone shaping filter (Warm vs Bright Grand Piano)
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = this.tone === 'warm' ? 3800 : 8500;

      const gain = this.ctx.createGain();
      const vol = Math.min(1.0, velocity * 1.15);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(vol, now + 0.008);
      gain.gain.setTargetAtTime(vol * 0.65, now + 0.15, 0.45);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + effDuration);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.compressor);
      if (this.reverbNode) gain.connect(this.reverbNode);

      src.start(now);
      src.stop(now + effDuration + 0.08);
      return;
    }

    // Fallback: Upgraded Acoustic-Modeling Piano (when offline / still loading)
    const factor = Math.pow(2, this.transpose / 12);
    this.playFreq(note.freq * factor, duration, velocity * 0.6);
  }

  public playFreq(freq: number, duration = 1.4, velocity = 0.45) {
    if (this.muted) return;
    this.ensureCtx();
    if (!this.ctx || !this.compressor) return;

    const effDuration = this.sustain ? Math.max(duration * 2.1, 2.8) : duration;
    const now = this.ctx.currentTime;

    // Low-pass filter envelope: bright hammer strike -> warm wooden decay
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    const startCut = this.tone === 'warm' ? Math.min(3600, freq * 7) : Math.min(6800, freq * 11);
    filter.frequency.setValueAtTime(startCut, now);
    filter.frequency.exponentialRampToValueAtTime(Math.max(420, freq * 1.8), now + 0.55);

    const master = this.ctx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.gain.linearRampToValueAtTime(velocity, now + 0.008);
    master.gain.exponentialRampToValueAtTime(velocity * 0.42, now + 0.18);
    master.gain.exponentialRampToValueAtTime(0.0006, now + effDuration);

    // 5 harmonics with subtle piano-string detuning (unison strings)
    const partials: Array<{ mult: number; detune: number; type: OscillatorType; gain: number }> = [
      { mult: 1, detune: -1.5, type: 'triangle', gain: 0.50 },
      { mult: 1, detune: +1.5, type: 'sine',     gain: 0.35 },
      { mult: 2, detune: +0.8, type: 'sine',     gain: 0.22 },
      { mult: 3, detune: -0.6, type: 'sine',     gain: 0.10 },
      { mult: 4, detune: +1.2, type: 'sine',     gain: 0.04 }
    ];

    partials.forEach((p) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = p.type;
      osc.frequency.setValueAtTime(freq * p.mult, now);
      osc.detune.setValueAtTime(p.detune, now);
      g.gain.setValueAtTime(p.gain, now);
      osc.connect(g);
      g.connect(filter);
      osc.start(now);
      osc.stop(now + effDuration + 0.05);
    });

    filter.connect(master);
    master.connect(this.compressor);
    if (this.reverbNode) master.connect(this.reverbNode);
  }

  public playClick(isStrong = false) {
    if (this.muted) return;
    this.ensureCtx();
    if (!this.ctx || !this.compressor) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(isStrong ? 1100 : 760, now);
    osc.frequency.exponentialRampToValueAtTime(isStrong ? 540 : 380, now + 0.04);
    g.gain.setValueAtTime(isStrong ? 0.32 : 0.16, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
    osc.connect(g);
    g.connect(this.compressor);
    osc.start(now);
    osc.stop(now + 0.06);
  }
}

export const pianoAudio = new PianoAudioEngine();
