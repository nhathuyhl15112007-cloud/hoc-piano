import React, { useEffect, useState } from 'react';
import {
  CheckCircle2, Circle, Clock, Disc, Flame, Play, RotateCcw,
  ShieldCheck, Sparkles, Square, Target, Volume2
} from 'lucide-react';
import { pianoAudio } from '../audio';
import { NOTE_MAP } from '../data/notes';
import type { UserProgress } from '../types';

export interface PracticeBlock {
  id: string;
  label: string;
  minutes: number;
  detail: string;
  targetTab?: 'curriculum' | 'songs' | 'sightpro' | 'sandbox';
}

export interface SessionPreset {
  id: 'standard30' | 'minimal25' | 'express10' | 'kids12';
  name: string;
  badge: string;
  totalMin: number;
  desc: string;
  blocks: PracticeBlock[];
}

export const SESSION_PRESETS: SessionPreset[] = [
  {
    id: 'standard30',
    name: '30 phút Chuẩn (Người mới)',
    badge: 'Khuyên dùng',
    totalMin: 30,
    desc: 'Cấu trúc cân bằng đầy đủ 6 phần theo chuẩn ABRSM / MTNA.',
    blocks: [
      { id: 'warmup', label: 'Warm-up & Thả lỏng tư thế', minutes: 3, detail: 'Kiểm tra cẳng tay ngang phím, vai thả lỏng, cổ tay trung tính.' },
      { id: 'tech', label: 'Five-Finger & Gam (Rule of 3)', minutes: 5, detail: 'Chạy C–D–E–F–G và gam C Major, 3 lần đúng liên tiếp mới tăng +3 BPM.' },
      { id: 'sight', label: 'Thị tấu + Nhịp (Pre-Scan)', minutes: 5, detail: 'Đọc bài thấp hơn trình độ repertoire, quét khóa/nhịp/quãng trước khi bấm.', targetTab: 'sightpro' },
      { id: 'rep', label: 'Repertoire chia đoạn 1–2 ô', minutes: 12, detail: 'Khoanh 1–2 ô khó, xác định lỗi nốt/nhịp/ngón rồi sửa đúng chỗ.', targetTab: 'songs' },
      { id: 'ear', label: 'Luyện tai & Hợp âm', minutes: 3, detail: 'Nghe đoán nốt và chuyển vòng hợp âm C–Am–F–G.', targetTab: 'sandbox' },
      { id: 'run', label: 'Run-through & Ghi âm nghe lại', minutes: 2, detail: 'Đánh liền mạch không dừng để tự kiểm tra âm đều & nhịp.' }
    ]
  },
  {
    id: 'minimal25',
    name: '25 phút Tối giản (5 ngày/tuần)',
    badge: 'Bận rộn',
    totalMin: 25,
    desc: 'Lịch tối giản bền vững cho người đi làm — tập trung tối đa vào bài hát.',
    blocks: [
      { id: 'tech', label: 'Kỹ thuật 5 ngón / Gam', minutes: 5, detail: 'Khởi động thả lỏng + Rhythmic variation dài–ngắn.' },
      { id: 'sight', label: 'Thị tấu & Hợp âm', minutes: 5, detail: 'Đọc 2–3 khuông ngẫu nhiên + chuyển thế đảo.', targetTab: 'sightpro' },
      { id: 'rep', label: 'Repertoire phân đoạn', minutes: 12, detail: 'Tách tay phải → tay trái → ghép 2 tay từng đoạn 4 ô.', targetTab: 'songs' },
      { id: 'run', label: 'Run-through & Ghi âm', minutes: 3, detail: 'Thu âm 1 lượt hoàn chỉnh và nghe lại tự đánh giá.' }
    ]
  },
  {
    id: 'express10',
    name: '10 phút Cấp tốc (Không bỏ buổi)',
    badge: 'Cứu chuỗi',
    totalMin: 10,
    desc: 'Hiệu quả hơn nhiều so với chờ 1 ngày "rảnh 60 phút"!',
    blocks: [
      { id: 'warmup', label: 'Warm-up thả lỏng', minutes: 2, detail: 'Thở đều, thả lỏng vai, đánh chậm C–D–E–F–G.' },
      { id: 'rep', label: 'Sửa đúng 1 đoạn khó', minutes: 6, detail: 'Khoanh đúng 1–2 ô nhịp hay vấp nhất và sửa dứt điểm.', targetTab: 'songs' },
      { id: 'run', label: 'Run-through ngắn', minutes: 2, detail: 'Chạy lại 1 lượt toàn đoạn vừa sửa để khóa trí nhớ cơ.' }
    ]
  },
  {
    id: 'kids12',
    name: '12 phút Trẻ 6 tuổi (Trò chơi)',
    badge: 'Trẻ em',
    totalMin: 12,
    desc: 'Biến mỗi chặng thành trò chơi ngắn vui nhộn, tránh quá tải cơ tay trẻ.',
    blocks: [
      { id: 'warmup', label: 'Trò chơi: Cầm quả bóng nhỏ', minutes: 2, detail: 'Cong nhẹ ngón tay như cầm bóng, chạm phím thật êm (pp).' },
      { id: 'tech', label: 'Trò chơi: 5 chú thỏ nhảy phím', minutes: 3, detail: 'Bấm C–D–E–F–G thật đều, không để ngón út bị xẹp.' },
      { id: 'sight', label: 'Săn nốt trên khuông nhạc', minutes: 3, detail: 'Tìm nốt Đô (gạch phụ) và Sol (dòng 2) thật nhanh!', targetTab: 'sightpro' },
      { id: 'rep', label: 'Biểu diễn 1 câu & Nhận sao', minutes: 4, detail: 'Đánh 1 câu bài Chúc Mừng Sinh Nhật hoặc Ode to Joy.', targetTab: 'songs' }
    ]
  }
];

const POSTURE_CHECKS = [
  'Ghế đặt sao cho cẳng tay gần ngang mặt phím',
  'Vai thả lỏng hoàn toàn, không nhô lên khi bấm',
  'Cổ tay ở vị trí trung tính, không gập gãy hay cứng đơ',
  'Ngón cong tự nhiên linh hoạt, không ấn đè bằng lực thừa'
];

const PRESCAN_CHECKS = [
  'Đã nhìn Khóa nhạc (Sol/Fa) & Số chỉ nhịp (4/4, 3/4, 2/4)',
  'Đã xác định vị trí đặt 5 ngón tay đầu tiên',
  'Đã quét trước các bước liền bậc / nhảy quãng 3–5',
  'Đã đếm nhẩm 1 ô nhịp trước khi chạm phím'
];

export const FIVE_FINGER_SEQ = ['C4', 'D4', 'E4', 'F4', 'G4', 'F4', 'E4', 'D4', 'C4'];

interface PracticeCoachTabProps {
  progress: UserProgress;
  onJumpTab: (tab: 'curriculum' | 'songs' | 'sightpro' | 'sandbox') => void;
  isRecording: boolean;
  recordedCount: number;
  onToggleRecord: () => void;
  onPlaybackRecord: () => void;
  fiveFingerActive: boolean;
  fiveFingerIdx: number;
  fiveFingerCleanRuns: number;
  fiveFingerBpm: number;
  onToggleFiveFinger: () => void;
  onChangeFiveFingerBpm: (bpm: number) => void;
}

export const PracticeCoachTab: React.FC<PracticeCoachTabProps> = ({
  progress,
  onJumpTab,
  isRecording,
  recordedCount,
  onToggleRecord,
  onPlaybackRecord,
  fiveFingerActive,
  fiveFingerIdx,
  fiveFingerCleanRuns,
  fiveFingerBpm,
  onToggleFiveFinger,
  onChangeFiveFingerBpm
}) => {
  const [presetId, setPresetId] = useState<SessionPreset['id']>('standard30');
  const [blockIdx, setBlockIdx] = useState(0);
  const [secLeft, setSecLeft] = useState(SESSION_PRESETS[0].blocks[0].minutes * 60);
  const [timerRunning, setTimerRunning] = useState(false);
  const [postureChecked, setPostureChecked] = useState<Record<number, boolean>>({});
  const [prescanChecked, setPrescanChecked] = useState<Record<number, boolean>>({});

  const [ffSubdiv, setFfSubdiv] = useState<'4' | '2' | '1' | '0.5'>('1');
  const [ffDynamic, setFfDynamic] = useState<'pp' | 'mf' | 'cresc'>('mf');
  const [rhythmVar, setRhythmVar] = useState<'even' | 'long-short' | 'short-long'>('long-short');
  const [diagTag, setDiagTag] = useState<'note' | 'rhythm' | 'finger' | 'coord'>('rhythm');

  const preset = SESSION_PRESETS.find((p) => p.id === presetId) || SESSION_PRESETS[0];
  const currentBlock = preset.blocks[blockIdx] || preset.blocks[0];

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecLeft((prev) => {
        if (prev <= 1) {
          pianoAudio.playClick(true);
          if (blockIdx + 1 < preset.blocks.length) {
            const nextIdx = blockIdx + 1;
            setBlockIdx(nextIdx);
            return preset.blocks[nextIdx].minutes * 60;
          }
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, blockIdx, preset]);

  const selectPreset = (id: SessionPreset['id']) => {
    const p = SESSION_PRESETS.find((x) => x.id === id)!;
    setPresetId(id);
    setBlockIdx(0);
    setSecLeft(p.blocks[0].minutes * 60);
    setTimerRunning(false);
  };

  const playRhythmicVariationDemo = () => {
    const scale = ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5'];
    let t = 0;
    const baseMs = (60 / fiveFingerBpm) * 500;
    scale.forEach((n, i) => {
      window.setTimeout(() => {
        const vel = ffDynamic === 'pp' ? 0.22 : ffDynamic === 'mf' ? 0.42 : 0.2 + i * 0.045;
        pianoAudio.playNote(n, 0.55, vel);
      }, t);
      if (rhythmVar === 'even') t += baseMs;
      else if (rhythmVar === 'long-short') t += i % 2 === 0 ? baseMs * 1.45 : baseMs * 0.55;
      else t += i % 2 === 0 ? baseMs * 0.55 : baseMs * 1.45;
    });
  };

  const masteredSongsCount = Object.values(progress.songStars).filter((s) => s >= 2).length;
  const completedDaysCount = Object.values(progress.dayStars).filter((s) => s > 0).length;
  const currentWeek = Math.min(12, Math.max(1, Math.ceil((completedDaysCount + 1) / 7)));
  const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  return (
    <section className="space-y-4">
      {/* 1. GUIDED PRACTICE SESSION TIMER */}
      <div className="bg-white rounded-2xl border border-[#E8DFD1] p-4 sm:p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base sm:text-lg font-extrabold flex items-center gap-2">
              <Clock className="w-5 h-5 text-[#C95D28]" /> Trợ Lý Buổi Tập Hôm Nay (Có Đồng Hồ Từng Chặng)
            </h2>
            <p className="text-xs text-[#6B5B53]">Chọn gói thời gian phù hợp — không bao giờ bỏ buổi dù chỉ có 10 phút!</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-xl bg-[#2C221E] text-[#FBD77C] font-mono text-lg font-extrabold">
              {fmt(secLeft)}
            </span>
            <button
              type="button"
              onClick={() => setTimerRunning((v) => !v)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold text-white flex items-center gap-1 ${
                timerRunning ? 'bg-[#2C221E]' : 'bg-[#C95D28] hover:bg-[#B24E1E]'
              }`}
            >
              {timerRunning ? <><Square className="w-3.5 h-3.5" /> Tạm dừng</> : <><Play className="w-3.5 h-3.5" /> Bắt đầu</>}
            </button>
            <button
              type="button"
              onClick={() => { setTimerRunning(false); setSecLeft(currentBlock.minutes * 60); }}
              className="p-2 rounded-xl bg-[#FAF7F0] border border-[#E8DFD1] hover:bg-[#FEF3C7]"
              title="Đặt lại đồng hồ chặng hiện tại"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2">
          {SESSION_PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => selectPreset(p.id)}
              className={`p-3 rounded-xl border text-left transition ${
                presetId === p.id ? 'bg-[#2C221E] text-white border-[#2C221E] shadow-md' : 'bg-[#FAF7F0] border-[#E8DFD1] hover:bg-[#FFF7ED]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${presetId === p.id ? 'bg-[#FBD77C] text-[#2C221E]' : 'bg-amber-100 text-amber-900'}`}>
                  {p.badge}
                </span>
                <span className="text-[11px] font-bold opacity-80">{p.totalMin} phút</span>
              </div>
              <div className="text-xs font-extrabold mt-1">{p.name}</div>
              <div className="text-[10px] opacity-75 mt-0.5 line-clamp-2">{p.desc}</div>
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {preset.blocks.map((b, i) => {
            const isCur = i === blockIdx;
            const isDone = i < blockIdx;
            return (
              <div
                key={b.id}
                onClick={() => { setBlockIdx(i); setSecLeft(b.minutes * 60); setTimerRunning(false); }}
                className={`cursor-pointer p-3 rounded-xl border transition flex flex-col justify-between gap-2 ${
                  isCur ? 'bg-[#FFF7ED] border-[#C95D28] ring-1 ring-[#C95D28]' : isDone ? 'bg-emerald-50 border-emerald-300' : 'bg-[#FAF7F0] border-[#E8DFD1]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span>{i + 1}. {b.label}</span>
                    <span className="text-[#C95D28]">{b.minutes}p</span>
                  </div>
                  <p className="text-[11px] text-[#4A3B34] mt-1">{b.detail}</p>
                </div>
                {b.targetTab && (
                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); onJumpTab(b.targetTab!); }}
                    className="self-start text-[11px] font-bold text-sky-700 hover:underline"
                  >
                    Mở phòng tập tương ứng →
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. FOUR SCIENTIFIC TECHNIQUE ENGINES */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl border border-[#E8DFD1] p-4 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-sm flex items-center gap-1.5">
              <Flame className="w-4 h-4 text-[#C95D28]" /> 1. Five-Finger & Quy Tắc 3 Lần Đúng (+3 BPM)
            </h3>
            <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[11px] font-bold">
              {fiveFingerBpm} BPM • Chuỗi: {fiveFingerCleanRuns}/3
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5 text-[11px]">
            <span className="font-bold text-[#6B5B53] self-center">Trường độ:</span>
            {(['4', '2', '1', '0.5'] as const).map((sub) => (
              <button key={sub} type="button" onClick={() => setFfSubdiv(sub)}
                className={`px-2 py-1 rounded-lg font-bold ${ffSubdiv === sub ? 'bg-[#2C221E] text-[#FBD77C]' : 'bg-[#FAF7F0] border border-[#E8DFD1]'}`}>
                {sub} phách
              </button>
            ))}
            <span className="font-bold text-[#6B5B53] self-center ml-1">Sắc thái:</span>
            {([['pp', 'pp (Nhẹ)'], ['mf', 'mf (Vừa)'], ['cresc', 'Crescendo']] as const).map(([k, lbl]) => (
              <button key={k} type="button" onClick={() => setFfDynamic(k)}
                className={`px-2 py-1 rounded-lg font-bold ${ffDynamic === k ? 'bg-[#C95D28] text-white' : 'bg-[#FAF7F0] border border-[#E8DFD1]'}`}>
                {lbl}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-1">
            {FIVE_FINGER_SEQ.map((n, i) => (
              <span key={i} className={`px-2 py-1 rounded-lg text-xs font-bold border ${
                fiveFingerActive && i === fiveFingerIdx ? 'bg-[#C95D28] text-white border-[#C95D28]' : 'bg-[#FAF7F0] border-[#E8DFD1]'
              }`}>
                {NOTE_MAP[n]?.vn}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <button type="button" onClick={onToggleFiveFinger}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold text-white ${fiveFingerActive ? 'bg-[#2C221E]' : 'bg-emerald-600 hover:bg-emerald-700'}`}>
              {fiveFingerActive ? '■ Dừng luyện 5 ngón' : '🎯 Tập 5 ngón (Tự +3 BPM)'}
            </button>
            <div className="flex items-center gap-1.5">
              <button type="button" onClick={() => onChangeFiveFingerBpm(Math.max(50, fiveFingerBpm - 3))} className="px-2 py-1 rounded bg-[#FAF7F0] border text-xs font-bold">-3</button>
              <button type="button" onClick={() => onChangeFiveFingerBpm(Math.min(140, fiveFingerBpm + 3))} className="px-2 py-1 rounded bg-[#FAF7F0] border text-xs font-bold">+3</button>
            </div>
          </div>

          <div className="bg-[#FAF7F0] rounded-xl p-2.5 border border-[#E8DFD1] flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1 text-[11px]">
              <span className="font-bold">Biến tấu nhịp (Giảm mỏi cơ):</span>
              {([['long-short', 'Dài–Ngắn'], ['short-long', 'Ngắn–Dài'], ['even', 'Đều']] as const).map(([v, lbl]) => (
                <button key={v} type="button" onClick={() => setRhythmVar(v)}
                  className={`px-2 py-0.5 rounded font-bold ${rhythmVar === v ? 'bg-sky-700 text-white' : 'bg-white border border-[#E8DFD1]'}`}>
                  {lbl}
                </button>
              ))}
            </div>
            <button type="button" onClick={playRhythmicVariationDemo} className="px-2.5 py-1 rounded-lg bg-[#2C221E] text-[#FBD77C] text-[11px] font-bold flex items-center gap-1">
              <Volume2 className="w-3 h-3" /> Nghe mẫu
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#E8DFD1] p-4 shadow-sm space-y-3">
          <h3 className="font-extrabold text-sm flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600" /> 2. Kiểm Tra Tư Thế (Taubman/MTNA) & Pre-Scan
          </h3>
          <div className="space-y-1.5">
            {POSTURE_CHECKS.map((txt, idx) => (
              <button key={idx} type="button" onClick={() => setPostureChecked((p) => ({ ...p, [idx]: !p[idx] }))}
                className="w-full text-left flex items-center gap-2 text-xs p-1.5 rounded-lg hover:bg-[#FAF7F0]">
                {postureChecked[idx] ? <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" /> : <Circle className="w-4 h-4 text-[#B7A99A] shrink-0" />}
                <span className={postureChecked[idx] ? 'line-through text-[#6B5B53]' : ''}>{txt}</span>
              </button>
            ))}
          </div>
          <div className="border-t border-[#E8DFD1] pt-2.5 space-y-1.5">
            <div className="text-[11px] font-bold text-sky-800 uppercase">Pre-Scan trước khi Thị tấu (Trinity/ABRSM):</div>
            <div className="grid sm:grid-cols-2 gap-1">
              {PRESCAN_CHECKS.map((txt, idx) => (
                <button key={idx} type="button" onClick={() => setPrescanChecked((p) => ({ ...p, [idx]: !p[idx] }))}
                  className="text-left flex items-start gap-1.5 text-[11px] p-1 rounded hover:bg-sky-50">
                  {prescanChecked[idx] ? <CheckCircle2 className="w-3.5 h-3.5 text-sky-600 shrink-0 mt-0.5" /> : <Circle className="w-3.5 h-3.5 text-[#B7A99A] shrink-0 mt-0.5" />}
                  <span>{txt}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 3. SEGMENTATION ERROR DIAGNOSIS + RUN-THROUGH RECORDER + 12-WEEK / 12-MONTH GOALS */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl border border-[#E8DFD1] p-4 shadow-sm space-y-3">
          <h3 className="font-extrabold text-sm flex items-center gap-1.5">
            <Disc className="w-4 h-4 text-rose-600" /> 3. Chẩn Đoán Lỗi 1–2 Ô Nhịp & Ghi Âm Run-Through
          </h3>
          <div className="flex flex-wrap gap-1.5 text-[11px]">
            {([
              ['note', 'Lỗi Nốt (Đọc chậm lại)'],
              ['rhythm', 'Lỗi Nhịp (Đếm to + Metronome)'],
              ['finger', 'Lỗi Ngón (Chốt số ngón cố định)'],
              ['coord', 'Lỗi 2 Tay (Tập riêng từng tay)']
            ] as const).map(([k, lbl]) => (
              <button key={k} type="button" onClick={() => setDiagTag(k)}
                className={`px-2.5 py-1 rounded-lg font-bold ${diagTag === k ? 'bg-[#C95D28] text-white' : 'bg-[#FAF7F0] border border-[#E8DFD1]'}`}>
                {lbl}
              </button>
            ))}
          </div>
          <div className="bg-[#FAF7F0] rounded-xl p-3 border border-[#E8DFD1] flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs text-[#4A3B34]">
              <strong>Thu âm tự kiểm tra:</strong> {recordedCount > 0 ? `Đã lưu ${recordedCount} nốt vừa đàn` : 'Bấm Ghi âm rồi đàn trên bàn phím bên dưới'}
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={onToggleRecord}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 ${
                  isRecording ? 'bg-rose-600 text-white animate-pulse' : 'bg-white border border-rose-300 text-rose-700'
                }`}>
                <span className="w-2 h-2 rounded-full bg-current" /> {isRecording ? 'Đang ghi (Dừng)' : 'Ghi âm'}
              </button>
              <button type="button" disabled={recordedCount === 0 || isRecording} onClick={onPlaybackRecord}
                className="px-3 py-1.5 rounded-xl text-xs font-bold bg-[#2C221E] text-[#FBD77C] disabled:opacity-40">
                ▶ Nghe lại
              </button>
            </div>
          </div>
        </div>

        <div className="bg-[#2C221E] text-[#FAF7F0] rounded-2xl p-4 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-sm flex items-center gap-1.5 text-[#FBD77C]">
              <Target className="w-4 h-4" /> Lịch 12 Tuần & Mục Tiêu 12 Tháng
            </h3>
            <span className="text-xs font-bold px-2 py-0.5 rounded bg-[#FBD77C]/20 text-[#FBD77C]">
              Tuần {currentWeek}/12
            </span>
          </div>
          <div className="grid grid-cols-6 sm:grid-cols-12 gap-1">
            {Array.from({ length: 12 }, (_, i) => {
              const wk = i + 1;
              const isPast = wk < currentWeek;
              const isNow = wk === currentWeek;
              return (
                <div key={wk} className={`py-1 rounded text-center text-[10px] font-bold ${
                  isNow ? 'bg-[#FBD77C] text-[#2C221E]' : isPast ? 'bg-emerald-600 text-white' : 'bg-white/10 text-[#D6CBC2]'
                }`}>
                  T{wk}
                </div>
              );
            })}
          </div>
          <div className="space-y-1.5 text-xs">
            <div className="flex justify-between">
              <span>🎵 8–12 bài yêu thích (≥ 2 sao):</span>
              <strong className="text-[#FBD77C]">{masteredSongsCount} / 12 bài</strong>
            </div>
            <div className="flex justify-between">
              <span>📅 Lộ trình 90 ngày (12 tuần):</span>
              <strong className="text-emerald-300">{completedDaysCount} / 90 ngày</strong>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-[#D6CBC2] pt-1">
              <Sparkles className="w-3.5 h-3.5 text-[#FBD77C] shrink-0" />
              <span>Kết hợp giáo trình nền tảng (Alfred Adult) + thực hành 25p/ngày tại đây.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
