import React, { useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, FileText, Music2, Sparkles } from 'lucide-react';
import { pianoAudio } from '../audio';
import { computeChordNotes } from './HarmonyStudioTab';

const CHROMATIC_SHARP = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

function transposeChordSymbol(symbol: string, semitones: number): string {
  const m = /^([A-G])(#|b)?(.*)$/.exec(symbol.trim());
  if (!m) return symbol;
  const baseMap: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  let idx = baseMap[m[1]] ?? 0;
  if (m[2] === '#') idx += 1;
  if (m[2] === 'b') idx -= 1;
  const nextIdx = (idx + semitones + 24) % 12;
  return `${CHROMATIC_SHARP[nextIdx]}${m[3] || ''}`;
}

function parseChordToNotes(symbol: string): { rh: string[]; lh: string[] } {
  const m = /^([A-G])(#|b)?(.*)$/.exec(symbol.trim());
  if (!m) return { rh: ['C4', 'E4', 'G4'], lh: ['C3'] };
  const baseMap: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  let rootIdx = baseMap[m[1]] ?? 0;
  if (m[2] === '#') rootIdx = (rootIdx + 1) % 12;
  if (m[2] === 'b') rootIdx = (rootIdx + 11) % 12;
  const qual = (m[3] || '').toLowerCase();

  let intervals = [0, 4, 7];
  if (qual.startsWith('m7')) intervals = [0, 3, 7, 10];
  else if (qual.startsWith('maj7')) intervals = [0, 4, 7, 11];
  else if (qual.startsWith('m')) intervals = [0, 3, 7];
  else if (qual.startsWith('sus2')) intervals = [0, 2, 7];
  else if (qual.startsWith('sus')) intervals = [0, 5, 7];
  else if (qual.startsWith('7')) intervals = [0, 4, 7, 10];
  else if (qual.includes('add9')) intervals = [0, 2, 4, 7];

  return computeChordNotes(rootIdx, intervals, 0);
}

const LEAD_TEMPLATES = [
  {
    name: 'Giấc Mơ Trưa (C Major)',
    style: 'ballad' as const,
    text: '[C] Em nằm em nhớ một ngày [G] trong veo, một [Am] mùa nghiêng nghiêng\n[G] Cánh đồng xa mờ, [F] cánh cò nghiêng [Dm] cuối [G] trời\n[C] Và gió theo em trôi [Am] bên dòng sông vắng\n[Dm] Đi những miền xanh thẳm [G] một tiếng chuông [C] chùa'
  },
  {
    name: 'Phiến Lá Tĩnh Lặng (G Major)',
    style: 'ballad' as const,
    text: '[G] Ngồi nhìn lá rơi ngoài [D] hiên vắng\n[Em7] Một mùa hạ đã [Bm7] trôi thật xa\n[C] Em là cánh chim [D] bay ngang trời\n[Bm7] Anh là tiếng ve [Em7] ngân giữa mùa [Am7] thu [D] buồn'
  },
  {
    name: 'Ballad Đệm Hát Tự Do (4 Hợp Âm)',
    style: 'pop' as const,
    text: '[C] Một ngày nắng lên thật [G] êm đềm\n[Am] Nhẹ nhàng lướt trên từng [F] phím đàn\n[C] Hợp âm nối nhau thành [Am] giai điệu\n[F] Hát vang lên bài [G] ca của [C] riêng mình'
  }
];

interface LeadSheetStudioTabProps {
  onHighlightKeys: (rh: string[], lh: string[], label: string) => void;
}

export const LeadSheetStudioTab: React.FC<LeadSheetStudioTabProps> = ({ onHighlightKeys }) => {
  const [lyrics, setLyrics] = useState(LEAD_TEMPLATES[0].text);
  const [transpose, setTranspose] = useState(0);
  const [style, setStyle] = useState<'ballad' | 'pop' | 'valse' | 'bossa'>('ballad');
  const [activeChord, setActiveChord] = useState<string>('');

  const playLeadChord = (rawChord: string) => {
    const transposed = transposeChordSymbol(rawChord, transpose);
    setActiveChord(transposed);
    const { rh, lh } = parseChordToNotes(transposed);
    onHighlightKeys(rh, lh, `Đệm ${transposed} (${style.toUpperCase()})`);

    if (style === 'ballad') {
      lh.forEach((n) => pianoAudio.playNote(n, 1.8, 0.55));
      rh.forEach((n, i) => window.setTimeout(() => pianoAudio.playNote(n, 1.4, 0.55), i * 160));
    } else if (style === 'pop') {
      lh.forEach((n) => pianoAudio.playNote(n, 1.2, 0.6));
      rh.forEach((n) => pianoAudio.playNote(n, 1.0, 0.55));
    } else if (style === 'valse') {
      lh.forEach((n) => pianoAudio.playNote(n, 1.2, 0.6));
      window.setTimeout(() => rh.forEach((n) => pianoAudio.playNote(n, 0.5, 0.45)), 280);
      window.setTimeout(() => rh.forEach((n) => pianoAudio.playNote(n, 0.5, 0.45)), 560);
    } else {
      // Bossa Nova syncopated feel
      lh.forEach((n) => pianoAudio.playNote(n, 1.0, 0.55));
      rh.forEach((n) => pianoAudio.playNote(n, 0.6, 0.5));
      window.setTimeout(() => rh.forEach((n) => pianoAudio.playNote(n, 0.5, 0.45)), 340);
    }
  };

  const renderedLines = useMemo(() => {
    return lyrics.split('\n').map((line, lIdx) => {
      const parts = line.split(/(\[[A-G][#b]?[^\]]*\])/g);
      return (
        <div key={lIdx} className="leading-9">
          {parts.map((part, pIdx) => {
            if (part.startsWith('[') && part.endsWith(']')) {
              const raw = part.slice(1, -1);
              const disp = transposeChordSymbol(raw, transpose);
              return (
                <button
                  key={pIdx}
                  type="button"
                  onClick={() => playLeadChord(raw)}
                  className={`inline-block mx-1 px-2 py-0.5 rounded-md text-xs font-extrabold border transition cursor-pointer ${
                    activeChord === disp
                      ? 'bg-[#C95D28] text-white border-[#C95D28] scale-105'
                      : 'bg-amber-100 text-amber-950 border-amber-400 hover:bg-[#C95D28] hover:text-white'
                  }`}
                >
                  {disp}
                </button>
              );
            }
            return <span key={pIdx}>{part}</span>;
          })}
        </div>
      );
    });
  }, [lyrics, transpose, style, activeChord]);

  return (
    <section className="bg-white rounded-2xl border border-[#E8DFD1] p-4 sm:p-5 shadow-sm space-y-4 text-[#2C221E]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E8DFD1] pb-3">
        <div>
          <h2 className="text-base sm:text-lg font-extrabold flex items-center gap-2">
            <FileText className="w-5 h-5 text-[#C95D28]" /> Phòng Đệm Hát Lead Sheet (Đổi Tông Nam / Nữ)
          </h2>
          <p className="text-xs text-[#6B5B53]">Dán lời bài hát có hợp âm [C] [Am] [F] [G] — bấm trực tiếp vào thẻ hợp âm để đàn tự đệm & xem phím 2 tay!</p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {LEAD_TEMPLATES.map((t) => (
            <button
              key={t.name}
              type="button"
              onClick={() => { setLyrics(t.text); setStyle(t.style); setTranspose(0); }}
              className="px-2.5 py-1 rounded-lg bg-[#FAF7F0] border border-[#E8DFD1] hover:bg-amber-50 text-xs font-bold"
            >
              {t.name}
            </button>
          ))}
        </div>
      </div>

      {/* Transpose & Accompaniment Style Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#FAF7F0] rounded-xl border border-[#E8DFD1] p-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-bold text-[#6B5B53] flex items-center gap-1">
            <Music2 className="w-3.5 h-3.5 text-[#C95D28]" /> Kiểu đệm:
          </span>
          {([
            ['ballad', 'Ballad Rải 4/4'],
            ['pop', 'Pop Chập 4/4'],
            ['valse', 'Valse 3/4'],
            ['bossa', 'Bossa Nova']
          ] as const).map(([k, lbl]) => (
            <button
              key={k}
              type="button"
              onClick={() => setStyle(k)}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                style === k ? 'bg-[#2C221E] text-[#FBD77C]' : 'bg-white border border-[#E8DFD1]'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-[#6B5B53]">Đổi tông giọng:</span>
          <button type="button" onClick={() => setTranspose((t) => Math.max(-6, t - 1))}
            className="p-1.5 rounded-lg bg-white border border-[#E8DFD1] hover:bg-amber-50">
            <ArrowDown className="w-3.5 h-3.5" />
          </button>
          <span className="px-2.5 py-1 rounded-lg bg-[#2C221E] text-[#FBD77C] text-xs font-extrabold min-w-[64px] text-center">
            {transpose === 0 ? 'Tông gốc' : transpose > 0 ? `+${transpose} cung` : `${transpose} cung`}
          </span>
          <button type="button" onClick={() => setTranspose((t) => Math.min(6, t + 1))}
            className="p-1.5 rounded-lg bg-white border border-[#E8DFD1] hover:bg-amber-50">
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Interactive Lead Sheet Display + Editor */}
      <div className="grid md:grid-cols-12 gap-4">
        <div className="md:col-span-7 bg-[#FFFDF9] rounded-xl border border-[#E8DFD1] p-4 text-sm sm:text-base font-medium">
          {renderedLines}
        </div>
        <div className="md:col-span-5 space-y-2">
          <div className="text-xs font-bold text-[#6B5B53] flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-[#C95D28]" /> Dán hoặc sửa lời + hợp âm của bạn:
          </div>
          <textarea
            value={lyrics}
            onChange={(e) => setLyrics(e.target.value)}
            rows={6}
            className="w-full rounded-xl border border-[#E8DFD1] bg-[#FAF7F0] p-3 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-[#C95D28]/40"
            placeholder="Ví dụ: [C] Nắng sớm rơi bên [G] thềm..."
          />
        </div>
      </div>
    </section>
  );
};
