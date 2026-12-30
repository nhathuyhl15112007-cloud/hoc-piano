import { NOTE_MAP } from './data/notes';

const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

function freqToNoteId(freq: number): string | null {
  if (freq < 120 || freq > 1120) return null;
  const midi = Math.round(69 + 12 * Math.log2(freq / 440));
  const oct = Math.floor(midi / 12) - 1;
  const name = NOTE_NAMES[((midi % 12) + 12) % 12];
  const id = `${name}${oct}`;
  return NOTE_MAP[id] ? id : null;
}

/** Normalized autocorrelation pitch detector tuned for Acoustic/Digital Piano (125Hz–1100Hz) */
function detectPitchHz(buf: Float32Array, sampleRate: number): { freq: number; rms: number } {
  const size = buf.length;
  let rms = 0;
  for (let i = 0; i < size; i++) rms += buf[i] * buf[i];
  rms = Math.sqrt(rms / size);
  if (rms < 0.018) return { freq: -1, rms };

  const minLag = Math.floor(sampleRate / 1100);
  const maxLag = Math.min(size - 1, Math.floor(sampleRate / 125));

  let bestLag = -1;
  let bestCorr = 0;

  for (let lag = minLag; lag <= maxLag; lag++) {
    let sum = 0;
    let norm1 = 0;
    let norm2 = 0;
    for (let i = 0; i < size - lag; i += 2) {
      const a = buf[i];
      const b = buf[i + lag];
      sum += a * b;
      norm1 += a * a;
      norm2 += b * b;
    }
    const denom = Math.sqrt(norm1 * norm2);
    const corr = denom > 0 ? sum / denom : 0;
    if (corr > 0.88 && corr > bestCorr) {
      bestCorr = corr;
      bestLag = lag;
    }
  }

  if (bestLag === -1) return { freq: -1, rms };
  return { freq: sampleRate / bestLag, rms };
}

export class MicPitchListener {
  private ctx: AudioContext | null = null;
  private stream: MediaStream | null = null;
  private analyser: AnalyserNode | null = null;
  private rafId: number | null = null;
  private buf = new Float32Array(2048);

  private candidateNote: string | null = null;
  private stableFrames = 0;
  private lastTriggeredNote: string | null = null;
  private lastTriggerTs = 0;

  public async start(
    onNoteDetected: (noteId: string) => void,
    onLiveSignal: (noteId: string | null, level: number) => void
  ): Promise<void> {
    this.stop();
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: false,
        noiseSuppression: false,
        autoGainControl: false
      }
    });
    this.stream = stream;

    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    this.ctx = new AudioCtx();
    const src = this.ctx.createMediaStreamSource(stream);
    this.analyser = this.ctx.createAnalyser();
    this.analyser.fftSize = 2048;
    src.connect(this.analyser);

    const tick = () => {
      if (!this.analyser || !this.ctx) return;
      this.analyser.getFloatTimeDomainData(this.buf);
      const { freq, rms } = detectPitchHz(this.buf, this.ctx.sampleRate);
      const level = Math.min(100, Math.round(rms * 550));
      const noteId = freq > 0 ? freqToNoteId(freq) : null;

      onLiveSignal(noteId, level);

      if (noteId) {
        if (noteId === this.candidateNote) {
          this.stableFrames++;
        } else {
          this.candidateNote = noteId;
          this.stableFrames = 1;
        }

        const now = performance.now();
        const cooldownOk = noteId !== this.lastTriggeredNote || now - this.lastTriggerTs > 420;
        if (this.stableFrames === 3 && cooldownOk) {
          this.lastTriggeredNote = noteId;
          this.lastTriggerTs = now;
          onNoteDetected(noteId);
        }
      } else {
        this.candidateNote = null;
        this.stableFrames = 0;
        if (performance.now() - this.lastTriggerTs > 500) {
          this.lastTriggeredNote = null;
        }
      }

      this.rafId = requestAnimationFrame(tick);
    };

    this.rafId = requestAnimationFrame(tick);
  }

  public stop() {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.stream) {
      this.stream.getTracks().forEach((t) => t.stop());
      this.stream = null;
    }
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
    this.analyser = null;
    this.candidateNote = null;
    this.stableFrames = 0;
  }
}
