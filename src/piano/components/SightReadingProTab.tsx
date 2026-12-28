import React from 'react';
import { Activity, BookMarked, Infinity as InfinityIcon, Play, RefreshCw, Square } from 'lucide-react';
import { pianoAudio } from '../audio';
import { NOTE_MAP } from '../data/notes';
import type { ClefMode } from '../types';
import { GrandStaffSvg, type StaffRenderItem } from './GrandStaffSvg';

export type SightProMode = 'endless' | 'tempo' | 'symbols';

interface SightReadingProTabProps {
  mode: SightProMode;
  onChangeMode: (m: SightProMode) => void;
  clef: ClefMode;
  onChangeClef: (c: ClefMode) => void;
  meter: '4/4' | '3/4' | '2/4';
  onChangeMeter: (m: '4/4' | '3/4' | '2/4') => void;
  items: StaffRenderItem[];
  activeIdx: number;
  streak: number;
  running: boolean;
  bpm: number;
  onChangeBpm: (bpm: number) => void;
  onToggleRun: () => void;
  onRegenerate: () => void;
}

const SYMBOL_CARDS = [
  {
    symbol: '♯',
    name: 'Dấu Thăng (Sharp)',
    desc: 'Nâng cao nốt nhạc lên nửa cung (bấm phím đen ngay bên phải). VD: Đô♯ (C#4), Sol♯ (G#4).',
    demoNotes: ['C4', 'C#4', 'D4']
  },
  {
    symbol: '♪',
    name: 'Nốt Móc Đơn (Eighth Note)',
    desc: 'Trường độ bằng 1/2 phách (đếm "1-và-2-và"). Hai nốt móc đơn bằng 1 nốt đen.',
    demoNotes: ['E4', 'F4', 'G4', 'A4']
  },
  {
    symbol: '𝄽',
    name: 'Dấu Lặng Đen (Quarter Rest)',
    desc: 'Nghỉ hoàn toàn đúng 1 phách — nhấc tay khỏi phím nhưng vẫn giữ đều nhịp đếm trong đầu.',
    demoNotes: ['C4', 'REST', 'E4']
  },
  {
    symbol: 'Ped.',
    name: 'Ký hiệu Pedal Ngân (Sustain)',
    desc: 'Đạp bàn đạp ngân tiếng (hoặc bật "Pedal ngân: Bật") để các nốt hòa quyện mượt mà.',
    demoNotes: ['C3', 'G3', 'C4', 'E4']
  }
];

export function generateRandomSightItems(clef: ClefMode, count = 8): StaffRenderItem[] {
  const treblePool = ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5', 'F#4'];
  const bassPool = ['C3', 'D3', 'E3', 'F3', 'G3', 'A3', 'B3', 'C4'];
  const durs: Array<'q' | 'h' | 'e'> = ['q', 'q', 'q', 'h', 'e'];

  const list: StaffRenderItem[] = [];
  for (let i = 0; i < count; i++) {
    const dur = durs[Math.floor(Math.random() * durs.length)];
    if (clef === 'treble') {
      const n = treblePool[Math.floor(Math.random() * treblePool.length)];
      list.push({ rhNotes: [n], lhNotes: [], dur, label: NOTE_MAP[n]?.vn || n });
    } else if (clef === 'bass') {
      const n = bassPool[Math.floor(Math.random() * bassPool.length)];
      list.push({ rhNotes: [], lhNotes: [n], dur, label: NOTE_MAP[n]?.vn || n });
    } else {
      const isBoth = i % 2 === 0;
      const rh = treblePool[Math.floor(Math.random() * (treblePool.length - 1))];
      const lh = bassPool[Math.floor(Math.random() * bassPool.length)];
      list.push({
        rhNotes: [rh],
        lhNotes: isBoth ? [lh] : [],
        dur: isBoth ? 'h' : 'q',
        pedal: i % 4 === 0,
        label: isBoth ? `${NOTE_MAP[lh]?.vn}+${NOTE_MAP[rh]?.vn}` : NOTE_MAP[rh]?.vn
      });
    }
  }
  return list;
}

export const SightReadingProTab: React.FC<SightReadingProTabProps> = ({
  mode,
  onChangeMode,
  clef,
  onChangeClef,
  meter,
  onChangeMeter,
  items,
  activeIdx,
  streak,
  running,
  bpm,
  onChangeBpm,
  onToggleRun,
  onRegenerate
}) => {
  const playSymbolDemo = (notes: string[]) => {
    notes.forEach((n, idx) => {
      window.setTimeout(() => {
        if (n !== 'REST') pianoAudio.playNote(n, 0.75, 0.42);
      }, idx * 360);
    });
  };

  return (
    <section className="bg-white rounded-2xl border border-[#E8DFD1] p-4 sm:p-5 shadow-sm space-y-4">
      {/* 3 Sub-mode Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E8DFD1] pb-3">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => onChangeMode('endless')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
              mode === 'endless' ? 'bg-sky-700 text-white shadow-sm' : 'bg-[#FAF7F0] border border-[#E8DFD1]'
            }`}
          >
            <InfinityIcon className="w-3.5 h-3.5" /> 1. Đọc Vô Hạn (Ngẫu nhiên)
          </button>
          <button
            type="button"
            onClick={() => onChangeMode('tempo')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
              mode === 'tempo' ? 'bg-[#C95D28] text-white shadow-sm' : 'bg-[#FAF7F0] border border-[#E8DFD1]'
            }`}
          >
            <Activity className="w-3.5 h-3.5" /> 2. Đọc Đuổi Nhịp (Metronome)
          </button>
          <button
            type="button"
            onClick={() => onChangeMode('symbols')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
              mode === 'symbols' ? 'bg-[#2C221E] text-[#FBD77C] shadow-sm' : 'bg-[#FAF7F0] border border-[#E8DFD1]'
            }`}
          >
            <BookMarked className="w-3.5 h-3.5" /> 3. Giải Mã Ký Hiệu Nhạc Lý
          </button>
        </div>

        {mode !== 'symbols' && (
          <div className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-300 text-xs font-extrabold text-emerald-800">
            Chuỗi đọc đúng: {streak} nốt
          </div>
        )}
      </div>

      {/* Mode 1 & 2: Endless & Tempo Sight-Reading */}
      {mode !== 'symbols' ? (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 bg-[#FAF7F0] rounded-xl border border-[#E8DFD1] p-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-bold text-[#6B5B53]">Khuông:</span>
              {([
                ['treble', 'Khóa Sol'],
                ['bass', 'Khóa Fa'],
                ['grand', 'Grand Staff 2 Tay']
              ] as const).map(([c, lbl]) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => onChangeClef(c)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                    clef === c ? 'bg-[#2C221E] text-[#FBD77C]' : 'bg-white border border-[#E8DFD1]'
                  }`}
                >
                  {lbl}
                </button>
              ))}

              <span className="text-xs font-bold text-[#6B5B53] ml-2">Nhịp:</span>
              {(['4/4', '3/4', '2/4'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => onChangeMeter(m)}
                  className={`px-2 py-1 rounded-lg text-xs font-bold ${
                    meter === m ? 'bg-sky-600 text-white' : 'bg-white border border-[#E8DFD1]'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {mode === 'tempo' && (
                <div className="flex items-center gap-1.5 text-xs font-bold">
                  <span>{bpm} BPM</span>
                  <input
                    type="range"
                    min={50}
                    max={110}
                    value={bpm}
                    onChange={(e) => onChangeBpm(Number(e.target.value))}
                    className="w-20 accent-[#C95D28]"
                  />
                </div>
              )}
              <button
                type="button"
                onClick={onRegenerate}
                className="px-3 py-1.5 rounded-xl bg-white border border-[#E8DFD1] hover:bg-[#FEF3C7] text-xs font-bold flex items-center gap-1"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Sinh bài mới
              </button>
              <button
                type="button"
                onClick={onToggleRun}
                className={`px-4 py-1.5 rounded-xl text-xs font-bold text-white flex items-center gap-1 shadow-sm ${
                  running ? 'bg-[#2C221E]' : mode === 'tempo' ? 'bg-[#C95D28]' : 'bg-sky-600'
                }`}
              >
                {running ? <><Square className="w-3.5 h-3.5" /> Dừng</> : <><Play className="w-3.5 h-3.5" /> Bắt đầu đọc</>}
              </button>
            </div>
          </div>

          <GrandStaffSvg
            clefMode={clef}
            meter={meter}
            items={items}
            activeIndex={activeIdx}
            showLabels={!running}
            showFingers
          />

          <p className="text-xs text-[#6B5B53]">
            {mode === 'endless'
              ? '💡 Chế độ Đọc Vô Hạn: Bấm đúng từng ô nhịp trên đàn — hết 8 nốt hệ thống tự sinh ngay khuông nhạc mới để bạn không bao giờ học vẹt!'
              : '💡 Chế độ Đọc Đuổi Nhịp: Con trỏ tự chạy theo tiếng Metronome — hãy tập nhìn trước 1 nốt và bấm khớp nhịp không dừng khựng!'}
          </p>
        </div>
      ) : (
        /* Mode 3: Music Notation Decoder */
        <div className="grid sm:grid-cols-2 gap-3">
          {SYMBOL_CARDS.map((card) => (
            <div
              key={card.name}
              className="bg-[#FAF7F0] rounded-xl border border-[#E8DFD1] p-4 flex items-start justify-between gap-3"
            >
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 rounded-xl bg-white border border-[#E8DFD1] flex items-center justify-center text-2xl font-serif font-bold text-[#C95D28] shrink-0">
                  {card.symbol}
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-[#2C221E]">{card.name}</h3>
                  <p className="text-xs text-[#4A3B34] mt-0.5 leading-relaxed">{card.desc}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => playSymbolDemo(card.demoNotes)}
                className="px-2.5 py-1.5 rounded-lg bg-[#2C221E] text-[#FBD77C] text-[11px] font-bold shrink-0 hover:bg-[#3F312B]"
              >
                ▶ Nghe mẫu
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
