import React, { useMemo, useState } from 'react';
import { Compass, Headphones, Layers, MoveHorizontal, Play, Square, Volume2 } from 'lucide-react';
import { pianoAudio } from '../audio';
import { NOTE_MAP, NOTES_CATALOG } from '../data/notes';

export interface ChordQualityDef {
  id: string;
  suffix: string;
  name: string;
  formula: string;
  intervals: number[];
  desc: string;
}

export const CHORD_QUALITIES: ChordQualityDef[] = [
  { id: 'maj',  suffix: '',     name: 'Trưởng (Major)',   formula: '1 – 3 – 5 (0, 4, 7 HS)',        intervals: [0, 4, 7],        desc: 'Vui sáng, vững chắc — nền tảng mọi bài hát.' },
  { id: 'min',  suffix: 'm',    name: 'Thứ (Minor)',      formula: '1 – ♭3 – 5 (0, 3, 7 HS)',       intervals: [0, 3, 7],        desc: 'Trầm lắng, tình cảm, sâu sắc.' },
  { id: 'sus2', suffix: 'sus2', name: 'Sus2',             formula: '1 – 2 – 5 (Root + 2 + 5 HS)',   intervals: [0, 2, 7],        desc: 'Mở rộng, trong trẻo, rất hay dùng thay hợp âm trưởng trong Ballad.' },
  { id: 'sus4', suffix: 'sus4', name: 'Sus4',             formula: '1 – 4 – 5 (Root + 5 + 2 HS)',   intervals: [0, 5, 7],        desc: 'Tạo cảm giác lơ lửng rồi giải quyết êm về hợp âm trưởng.' },
  { id: '5',    suffix: '5',    name: 'Power (5)',        formula: '1 – 5 (0, 7 HS)',               intervals: [0, 7],           desc: 'Mạnh mẽ, không phân biệt trưởng/thứ.' },
  { id: '6',    suffix: '6',    name: 'Trưởng 6',         formula: '1 – 3 – 5 – 6',                 intervals: [0, 4, 7, 9],     desc: 'Màu cổ điển, ấm áp kiểu nhạc Jazz/Swing.' },
  { id: 'm6',   suffix: 'm6',   name: 'Thứ 6',            formula: '1 – ♭3 – 5 – 6',                intervals: [0, 3, 7, 9],     desc: 'Sâu lắng, huyền bí.' },
  { id: '7',    suffix: '7',    name: 'Át 7 (Dom7)',      formula: '1 – 3 – 5 – ♭7',                intervals: [0, 4, 7, 10],    desc: 'Tạo lực hút cực mạnh kéo về hợp âm chủ.' },
  { id: 'm7',   suffix: 'm7',   name: 'Thứ 7 (m7)',       formula: '1 – ♭3 – 5 – ♭7',               intervals: [0, 3, 7, 10],    desc: 'Mềm mại, hiện đại (Em7, Bm7, Am7 trong Ballad).' },
  { id: 'maj7', suffix: 'maj7', name: 'Trưởng 7 (Maj7)',  formula: '1 – 3 – 5 – 7',                 intervals: [0, 4, 7, 11],    desc: 'Mơ màng, sang trọng kiểu Lo-fi / Indie.' },
  { id: '9',    suffix: '9',    name: 'Dom 9',            formula: '1 – 3 – 5 – ♭7 – 9',            intervals: [0, 4, 7, 10, 14],desc: 'Giàu màu sắc R&B / Soul.' },
  { id: 'm9',   suffix: 'm9',   name: 'Thứ 9 (m9)',       formula: '1 – ♭3 – 5 – ♭7 – 9',           intervals: [0, 3, 7, 10, 14],desc: 'Cực kỳ sâu lắng cho Ballad hiện đại.' },
  { id: 'maj9', suffix: 'maj9', name: 'Trưởng 9 (Maj9)',  formula: '1 – 3 – 5 – 7 – 9',             intervals: [0, 4, 7, 11, 14],desc: 'Bay bổng, lấp lánh như nhạc phim.' },
  { id: 'aug',  suffix: '+',    name: 'Tăng (Aug)',       formula: '1 – 3 – ♯5 (0, 4, 8 HS)',       intervals: [0, 4, 8],        desc: 'Tạo sức căng dẫn chuyển tiếp.' },
  { id: 'dim',  suffix: '°',    name: 'Giảm (Dim)',       formula: '1 – ♭3 – ♭5 (0, 3, 6 HS)',      intervals: [0, 3, 6],        desc: 'Kịch tính, thường làm hợp âm lướt.' }
];

export const ROOTS_12 = [
  { label: 'C',     idx: 0 },
  { label: 'C♯/D♭', idx: 1 },
  { label: 'D',     idx: 2 },
  { label: 'D♯/E♭', idx: 3 },
  { label: 'E',     idx: 4 },
  { label: 'F',     idx: 5 },
  { label: 'F♯/G♭', idx: 6 },
  { label: 'G',     idx: 7 },
  { label: 'G♯/A♭', idx: 8 },
  { label: 'A',     idx: 9 },
  { label: 'A♯/B♭', idx: 10 },
  { label: 'B',     idx: 11 }
];

const CIRCLE_OF_FIFTHS = [
  { major: 'C',  minor: 'Am',  rootIdx: 0,  sig: '0 dấu hóa',          diatonic: ['C', 'Dm', 'Em', 'F', 'G', 'Am'] },
  { major: 'G',  minor: 'Em',  rootIdx: 7,  sig: '1♯ (F♯)',            diatonic: ['G', 'Am', 'Bm', 'C', 'D', 'Em'] },
  { major: 'D',  minor: 'Bm',  rootIdx: 2,  sig: '2♯ (F♯, C♯)',        diatonic: ['D', 'Em', 'F#m', 'G', 'A', 'Bm'] },
  { major: 'A',  minor: 'F#m', rootIdx: 9,  sig: '3♯ (F♯, C♯, G♯)',    diatonic: ['A', 'Bm', 'C#m', 'D', 'E', 'F#m'] },
  { major: 'E',  minor: 'C#m', rootIdx: 4,  sig: '4♯ (F♯,C♯,G♯,D♯)',   diatonic: ['E', 'F#m', 'G#m', 'A', 'B', 'C#m'] },
  { major: 'B',  minor: 'G#m', rootIdx: 11, sig: '5♯',                 diatonic: ['B', 'C#m', 'D#m', 'E', 'F#', 'G#m'] },
  { major: 'Gb', minor: 'Ebm', rootIdx: 6,  sig: '6♭ / 6♯',            diatonic: ['Gb', 'Abm', 'Bbm', 'B', 'Db', 'Ebm'] },
  { major: 'Db', minor: 'Bbm', rootIdx: 1,  sig: '5♭',                 diatonic: ['Db', 'Ebm', 'Fm', 'Gb', 'Ab', 'Bbm'] },
  { major: 'Ab', minor: 'Fm',  rootIdx: 8,  sig: '4♭ (B♭,E♭,A♭,D♭)',   diatonic: ['Ab', 'Bbm', 'Cm', 'Db', 'Eb', 'Fm'] },
  { major: 'Eb', minor: 'Cm',  rootIdx: 3,  sig: '3♭ (B♭, E♭, A♭)',    diatonic: ['Eb', 'Fm', 'Gm', 'Ab', 'Bb', 'Cm'] },
  { major: 'Bb', minor: 'Gm',  rootIdx: 10, sig: '2♭ (B♭, E♭)',        diatonic: ['Bb', 'Cm', 'Dm', 'Eb', 'F', 'Gm'] },
  { major: 'F',  minor: 'Dm',  rootIdx: 5,  sig: '1♭ (B♭)',            diatonic: ['F', 'Gm', 'Am', 'Bb', 'C', 'Dm'] }
];

const SHAPE_SHIFT_STEPS = [
  { hand: 'LH', chord: 'C',  lh: ['C3'], rh: [],              hint: 'Bước 1: Tay Trái bấm nốt Bass Đô (C3) — màu xanh dương' },
  { hand: 'RH', chord: 'C',  lh: [],     rh: ['C4','E4','G4'],hint: 'Bước 2: Tay Phải chập khung 1–3–5 tại Đô (C – E – G)' },
  { hand: 'LH', chord: 'Am', lh: ['A3'], rh: [],              hint: 'Bước 3: Tay Trái chuyển sang nốt Bass La (A3)' },
  { hand: 'RH', chord: 'Am', lh: [],     rh: ['A4','C5','E5'],hint: 'Bước 4: Dịch nguyên khung 1–3–5 sang Am (A – C – E)' },
  { hand: 'LH', chord: 'F',  lh: ['F3'], rh: [],              hint: 'Bước 5: Tay Trái chuyển sang nốt Bass Fa (F3)' },
  { hand: 'RH', chord: 'F',  lh: [],     rh: ['F4','A4','C5'],hint: 'Bước 6: Dịch nguyên khung 1–3–5 sang F (F – A – C)' },
  { hand: 'LH', chord: 'G',  lh: ['G3'], rh: [],              hint: 'Bước 7: Tay Trái dịch lên 1 phím sang Sol (G3)' },
  { hand: 'RH', chord: 'G',  lh: [],     rh: ['G4','B4','D5'],hint: 'Bước 8: Dịch nguyên khung 1–3–5 lên 1 phím ra G (G – B – D)' }
];

export function computeChordNotes(rootIdx: number, intervals: number[], inversion = 0): { rh: string[]; lh: string[] } {
  const baseIdx = 12 + rootIdx;
  const bassIdx = rootIdx;
  const indices = intervals.map((semi) => baseIdx + semi);
  for (let i = 0; i < inversion && i < indices.length; i++) {
    indices[i] += 12;
  }
  indices.sort((a, b) => a - b);
  const rh = indices.map((idx) => NOTES_CATALOG[idx]?.id).filter(Boolean) as string[];
  const lh = NOTES_CATALOG[bassIdx] ? [NOTES_CATALOG[bassIdx].id] : [];
  return { rh, lh };
}

interface HarmonyStudioTabProps {
  onHighlightKeys: (rh: string[], lh: string[], noteText: string) => void;
  earTarget: string;
  earFeedback: string;
  onNewEarNote: () => void;
  onReplayEarNote: () => void;
}

export const HarmonyStudioTab: React.FC<HarmonyStudioTabProps> = ({
  onHighlightKeys,
  earTarget,
  earFeedback,
  onNewEarNote,
  onReplayEarNote
}) => {
  const [subTab, setSubTab] = useState<'circle' | 'encyclopedia' | 'shapeshift' | 'ear'>('circle');
  const [circleIdx, setCircleIdx] = useState(0);
  const [rootIdx, setRootIdx] = useState(0);
  const [qualityId, setQualityId] = useState('sus2');
  const [inversion, setInversion] = useState(0);
  const [shiftStep, setShiftStep] = useState(0);
  const [shiftPlaying, setShiftPlaying] = useState(false);

  const selectedCircle = CIRCLE_OF_FIFTHS[circleIdx];
  const selectedQuality = CHORD_QUALITIES.find((q) => q.id === qualityId) || CHORD_QUALITIES[0];

  const encNotes = useMemo(
    () => computeChordNotes(rootIdx, selectedQuality.intervals, inversion),
    [rootIdx, selectedQuality, inversion]
  );

  const playNotes = (rh: string[], lh: string[], arp = false, label = '') => {
    onHighlightKeys(rh, lh, label);
    lh.forEach((n) => pianoAudio.playNote(n, 1.3, 0.32));
    if (!arp) {
      rh.forEach((n) => pianoAudio.playNote(n, 1.3, 0.36));
    } else {
      rh.forEach((n, i) => window.setTimeout(() => pianoAudio.playNote(n, 0.9, 0.38), i * 170));
    }
  };

  const playDiatonicChord = (symbol: string) => {
    const isMin = symbol.endsWith('m');
    const cleanRoot = symbol.replace('m', '');
    const mapRoot: Record<string, number> = { C: 0, 'C#': 1, Db: 1, D: 2, 'D#': 3, Eb: 3, E: 4, F: 5, 'F#': 6, Gb: 6, G: 7, 'G#': 8, Ab: 8, A: 9, 'A#': 10, Bb: 10, B: 11 };
    const rIdx = mapRoot[cleanRoot] ?? 0;
    const { rh, lh } = computeChordNotes(rIdx, isMin ? [0, 3, 7] : [0, 4, 7], 0);
    playNotes(rh, lh, false, `Hợp âm ${symbol}: ${rh.map((id) => NOTE_MAP[id]?.vn || id).join(' – ')}`);
  };

  const triggerShiftStep = (idx: number) => {
    const st = SHAPE_SHIFT_STEPS[idx];
    setShiftStep(idx);
    playNotes(st.rh, st.lh, false, st.hint);
  };

  const runShiftDemo = () => {
    if (shiftPlaying) {
      setShiftPlaying(false);
      return;
    }
    setShiftPlaying(true);
    SHAPE_SHIFT_STEPS.forEach((st, i) => {
      window.setTimeout(() => {
        setShiftStep(i);
        playNotes(st.rh, st.lh, false, st.hint);
        if (i === SHAPE_SHIFT_STEPS.length - 1) setShiftPlaying(false);
      }, i * 650);
    });
  };

  return (
    <section className="bg-white rounded-2xl border border-[#E8DFD1] p-4 sm:p-5 shadow-sm space-y-4">
      <div className="flex flex-wrap gap-1.5 border-b border-[#E8DFD1] pb-3">
        <button type="button" onClick={() => setSubTab('circle')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 ${subTab === 'circle' ? 'bg-violet-700 text-white shadow-sm' : 'bg-[#FAF7F0] border border-[#E8DFD1]'}`}>
          <Compass className="w-3.5 h-3.5" /> 1. Vòng Tròn Quãng 5
        </button>
        <button type="button" onClick={() => setSubTab('encyclopedia')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 ${subTab === 'encyclopedia' ? 'bg-[#C95D28] text-white shadow-sm' : 'bg-[#FAF7F0] border border-[#E8DFD1]'}`}>
          <Layers className="w-3.5 h-3.5" /> 2. Bách Khoa 12 Giọng × 15 Hợp Âm
        </button>
        <button type="button" onClick={() => setSubTab('shapeshift')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 ${subTab === 'shapeshift' ? 'bg-emerald-700 text-white shadow-sm' : 'bg-[#FAF7F0] border border-[#E8DFD1]'}`}>
          <MoveHorizontal className="w-3.5 h-3.5" /> 3. Trượt Khung 1–3–5 & 2 Tay LH→RH
        </button>
        <button type="button" onClick={() => setSubTab('ear')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 ${subTab === 'ear' ? 'bg-sky-700 text-white shadow-sm' : 'bg-[#FAF7F0] border border-[#E8DFD1]'}`}>
          <Headphones className="w-3.5 h-3.5" /> 4. Luyện Tai
        </button>
      </div>

      {subTab === 'circle' && (
        <div className="grid md:grid-cols-12 gap-4 items-center">
          <div className="md:col-span-5 flex justify-center">
            <svg viewBox="0 0 260 260" className="w-64 h-64" aria-label="Vòng tròn Quãng 5 tương tác">
              <circle cx="130" cy="130" r="118" fill="#FAF7F0" stroke="#E8DFD1" strokeWidth="2" />
              <circle cx="130" cy="130" r="74" fill="#FFFFFF" stroke="#E8DFD1" strokeWidth="1.5" />
              <circle cx="130" cy="130" r="36" fill="#2C221E" />
              <text x="130" y="127" textAnchor="middle" fontSize="11" fontWeight="800" fill="#FBD77C">Quãng 5</text>
              <text x="130" y="141" textAnchor="middle" fontSize="9" fill="#E8DFD1">12 Giọng</text>
              {CIRCLE_OF_FIFTHS.map((item, i) => {
                const angle = ((i * 30 - 90) * Math.PI) / 180;
                const mx = 130 + Math.cos(angle) * 96;
                const my = 130 + Math.sin(angle) * 96;
                const ix = 130 + Math.cos(angle) * 55;
                const iy = 130 + Math.sin(angle) * 55;
                const isSel = i === circleIdx;
                return (
                  <g key={item.major} className="cursor-pointer" onClick={() => { setCircleIdx(i); playDiatonicChord(item.major); }}>
                    <circle cx={mx} cy={my} r={isSel ? 17 : 14} fill={isSel ? '#7C3AED' : '#EDE9FE'} stroke={isSel ? '#4C1D95' : '#C4B5FD'} strokeWidth="1.5" />
                    <text x={mx} y={my + 4} textAnchor="middle" fontSize="11" fontWeight="800" fill={isSel ? '#FFFFFF' : '#4C1D95'}>{item.major}</text>
                    <text x={ix} y={iy + 3} textAnchor="middle" fontSize="9" fontWeight="700" fill={isSel ? '#C95D28' : '#6B5B53'}>{item.minor}</text>
                  </g>
                );
              })}
            </svg>
          </div>
          <div className="md:col-span-7 bg-[#FAF7F0] rounded-xl border border-[#E8DFD1] p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-xs font-bold text-violet-700 uppercase">Giọng đang chọn</div>
                <h3 className="text-xl font-extrabold">{selectedCircle.major} Trưởng / {selectedCircle.minor} Thứ song song</h3>
              </div>
              <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-900 text-xs font-bold">Hóa biểu: {selectedCircle.sig}</span>
            </div>
            <div className="text-xs font-bold text-[#6B5B53]">6 Hợp âm chuẩn trong giọng {selectedCircle.major} (Bấm để nghe & xem phím):</div>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {selectedCircle.diatonic.map((ch, idx) => (
                <button key={ch} type="button" onClick={() => playDiatonicChord(ch)}
                  className="py-2 rounded-xl bg-white border border-[#E8DFD1] hover:border-violet-500 hover:bg-violet-50 text-center transition">
                  <div className="text-[10px] text-[#6B5B53] font-bold">{['I','ii','iii','IV','V','vi'][idx]}</div>
                  <div className="text-sm font-extrabold text-[#2C221E]">{ch}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {subTab === 'encyclopedia' && (
        <div className="space-y-3">
          <div className="grid grid-cols-6 sm:grid-cols-12 gap-1">
            {ROOTS_12.map((r) => (
              <button key={r.idx} type="button"
                onClick={() => { setRootIdx(r.idx); const n = computeChordNotes(r.idx, selectedQuality.intervals, inversion); playNotes(n.rh, n.lh, false, `${r.label}${selectedQuality.suffix}`); }}
                className={`py-1.5 rounded-lg text-xs font-extrabold border ${rootIdx === r.idx ? 'bg-[#2C221E] text-[#FBD77C] border-[#2C221E]' : 'bg-[#FAF7F0] border-[#E8DFD1]'}`}>
                {r.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {CHORD_QUALITIES.map((q) => (
              <button key={q.id} type="button"
                onClick={() => { setQualityId(q.id); setInversion(0); const n = computeChordNotes(rootIdx, q.intervals, 0); playNotes(n.rh, n.lh, false, `${ROOTS_12[rootIdx].label}${q.suffix}`); }}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${qualityId === q.id ? 'bg-[#C95D28] text-white border-[#C95D28]' : 'bg-white border-[#E8DFD1] hover:bg-amber-50'}`}>
                {q.name}
              </button>
            ))}
          </div>

          <div className="bg-[#FFF7ED] rounded-xl border border-[#FED7AA] p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-2xl font-extrabold text-[#C95D28]">{ROOTS_12[rootIdx].label}{selectedQuality.suffix}</span>
                <span className="px-2 py-0.5 rounded bg-white border border-[#FED7AA] text-xs font-bold text-[#9A3412]">{selectedQuality.formula}</span>
              </div>
              <p className="text-xs text-[#4A3B34]">
                Các phím cần bấm: <strong>{encNotes.rh.map((id) => `${NOTE_MAP[id]?.vn} (${id})`).join(' – ')}</strong> • {selectedQuality.desc}
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {['Gốc', 'Đảo 1', 'Đảo 2'].map((lbl, idx) => (
                <button key={lbl} type="button" onClick={() => { setInversion(idx); const n = computeChordNotes(rootIdx, selectedQuality.intervals, idx); playNotes(n.rh, n.lh, false); }}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-bold ${inversion === idx ? 'bg-[#2C221E] text-[#FBD77C]' : 'bg-white border border-[#FED7AA]'}`}>
                  {lbl}
                </button>
              ))}
              <button type="button" onClick={() => playNotes(encNotes.rh, encNotes.lh, false)} className="px-3 py-1.5 rounded-lg bg-[#C95D28] text-white text-xs font-bold flex items-center gap-1">
                <Volume2 className="w-3.5 h-3.5" /> Chập
              </button>
              <button type="button" onClick={() => playNotes(encNotes.rh, encNotes.lh, true)} className="px-3 py-1.5 rounded-lg bg-white border border-[#FED7AA] text-xs font-bold">
                ♪ Rải
              </button>
            </div>
          </div>
        </div>
      )}

      {subTab === 'shapeshift' && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 bg-emerald-50 border border-emerald-200 rounded-xl p-3">
            <div className="text-xs text-emerald-950">
              <strong>Bí quyết 1–3–5 không cần học thuộc nốt:</strong> Bấm <strong>C</strong> → dịch khung sang trái 2 phím trắng ra <strong>Am</strong> → dịch trái 2 phím ra <strong>F</strong> → dịch phải 1 phím ra <strong>G</strong>!
            </div>
            <button type="button" onClick={runShiftDemo}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold text-white flex items-center gap-1 ${shiftPlaying ? 'bg-[#2C221E]' : 'bg-emerald-600 hover:bg-emerald-700'}`}>
              {shiftPlaying ? <><Square className="w-3.5 h-3.5" /> Đang chạy</> : <><Play className="w-3.5 h-3.5" /> Chạy mẫu Luân phiên 2 Tay</>}
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {SHAPE_SHIFT_STEPS.map((st, idx) => (
              <button key={idx} type="button" onClick={() => triggerShiftStep(idx)}
                className={`p-2.5 rounded-xl border text-left transition ${
                  shiftStep === idx ? 'ring-2 ring-[#2C221E] bg-[#FAF7F0] border-[#2C221E]' : 'bg-white border-[#E8DFD1] hover:bg-[#FAF7F0]'
                }`}>
                <div className="flex items-center justify-between text-[11px] font-extrabold">
                  <span className={st.hand === 'LH' ? 'text-blue-700' : 'text-[#C95D28]'}>
                    {st.hand === 'LH' ? '🔵 Tay Trái (Bass)' : '🔴 Tay Phải (1-3-5)'}
                  </span>
                  <span>{st.chord}</span>
                </div>
                <div className="text-[10px] text-[#6B5B53] mt-1">{st.hand === 'LH' ? st.lh.join('') : st.rh.map((n) => NOTE_MAP[n]?.vn).join('–')}</div>
              </button>
            ))}
          </div>
        </div>
      )}

      {subTab === 'ear' && (
        <div className="bg-[#FAF7F0] rounded-xl border border-[#E8DFD1] p-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs sm:text-sm font-medium text-[#2C221E]">{earFeedback}</p>
          <div className="flex gap-2">
            <button type="button" onClick={onNewEarNote} className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold">
              🔊 Nghe nốt mới
            </button>
            <button type="button" onClick={onReplayEarNote} className="px-3 py-2 rounded-xl bg-white border border-[#E8DFD1] text-xs font-bold">
              Nghe lại ({earTarget ? '♪' : ''})
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
