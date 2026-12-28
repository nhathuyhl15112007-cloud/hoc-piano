import React from 'react';
import { NOTES_CATALOG } from '../data/notes';
import type { KeyboardRange, LabelMode } from '../types';

interface PianoKeyboardProps {
  range: KeyboardRange;
  labelMode: LabelMode;
  showKbdHints: boolean;
  rhNotes: Set<string>;
  lhNotes: Set<string>;
  rhFingers: Record<string, number>;
  lhFingers: Record<string, number>;
  activeNotes: Set<string>;
  feedbackNote: { id: string; status: 'correct' | 'wrong' } | null;
  onKeyPress: (noteId: string) => void;
}

export const PianoKeyboard: React.FC<PianoKeyboardProps> = ({
  range,
  labelMode,
  showKbdHints,
  rhNotes,
  lhNotes,
  rhFingers,
  lhFingers,
  activeNotes,
  feedbackNote,
  onKeyPress
}) => {
  const visibleNotes =
    range === '10'
      ? NOTES_CATALOG.slice(12, 29)
      : range === '15'
        ? NOTES_CATALOG.slice(12)
        : NOTES_CATALOG;

  const whiteNotes = visibleNotes.filter((n) => !n.black);
  const whiteWidthPct = 100 / whiteNotes.length;

  let whiteIdxSoFar = -1;
  const blackKeys: Array<{ note: (typeof NOTES_CATALOG)[number]; leftPct: number; widthPct: number }> = [];
  visibleNotes.forEach((n) => {
    if (!n.black) {
      whiteIdxSoFar++;
    } else {
      const w = whiteWidthPct * 0.62;
      blackKeys.push({
        note: n,
        widthPct: w,
        leftPct: (whiteIdxSoFar + 1) * whiteWidthPct - w / 2
      });
    }
  });

  return (
    <div className="w-full overflow-x-auto select-none touch-manipulation">
      <div
        className={`relative flex w-full h-44 sm:h-52 rounded-xl overflow-hidden border-2 border-[#2C221E] bg-[#1F1916] shadow-lg ${
          range === 'twohand' ? 'min-w-[760px]' : ''
        }`}
        role="group"
        aria-label="Bàn phím đàn Piano 2 tay"
      >
        {whiteNotes.map((note) => {
          const isActive = activeNotes.has(note.id);
          const isRH = rhNotes.has(note.id);
          const isLH = lhNotes.has(note.id);
          const isCorrect = feedbackNote?.id === note.id && feedbackNote.status === 'correct';
          const isWrong = feedbackNote?.id === note.id && feedbackNote.status === 'wrong';

          let bgClass = 'bg-white hover:bg-[#FFF9EB]';
          if (isCorrect) bgClass = 'bg-emerald-300';
          else if (isWrong) bgClass = 'bg-rose-300';
          else if (isActive) bgClass = 'bg-amber-500 text-white translate-y-0.5';
          else if (isLH) bgClass = 'bg-blue-100 shadow-[inset_0_-6px_0_#2563EB]';
          else if (isRH) bgClass = 'bg-amber-100 shadow-[inset_0_-6px_0_#C95D28]';

          const finger = lhFingers[note.id] || rhFingers[note.id];
          const isLhFinger = Boolean(lhFingers[note.id]);

          return (
            <button
              key={note.id}
              type="button"
              onMouseDown={(e) => {
                e.preventDefault();
                onKeyPress(note.id);
              }}
              onTouchStart={(e) => {
                e.preventDefault();
                onKeyPress(note.id);
              }}
              className={`relative flex-1 h-full border-r border-[#2C221E]/80 last:border-r-0 flex flex-col justify-end items-center pb-2.5 cursor-pointer transition-all duration-75 ${bgClass}`}
            >
              {finger && (
                <span
                  className={`w-5 h-5 rounded-full text-[11px] font-bold text-white flex items-center justify-center mb-1 shadow-sm ${
                    isLhFinger ? 'bg-blue-600' : 'bg-[#C95D28]'
                  }`}
                >
                  {finger}
                </span>
              )}
              {labelMode !== 'none' && (
                <span
                  className={`text-[11px] sm:text-xs font-bold leading-none ${
                    note.id === 'C4'
                      ? 'text-[#C95D28]'
                      : note.clef === 'bass'
                        ? 'text-blue-800'
                        : 'text-[#2C221E]'
                  }`}
                >
                  {labelMode === 'vn' ? note.vn : note.intl}
                  {note.id === 'C4' && range === 'twohand' ? '4' : ''}
                </span>
              )}
              {showKbdHints && note.kbd && (
                <span className="text-[9px] text-[#9A8A80] font-mono mt-0.5 hidden sm:inline">
                  {note.kbd}
                </span>
              )}
            </button>
          );
        })}

        {blackKeys.map(({ note, leftPct, widthPct }) => {
          const isActive = activeNotes.has(note.id);
          const isRH = rhNotes.has(note.id);
          const isLH = lhNotes.has(note.id);
          return (
            <button
              key={note.id}
              type="button"
              style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
              onMouseDown={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onKeyPress(note.id);
              }}
              onTouchStart={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onKeyPress(note.id);
              }}
              className={`absolute top-0 h-[58%] z-10 rounded-b-md border border-black border-t-0 flex flex-col justify-end items-center pb-1.5 text-[9px] font-bold cursor-pointer shadow-md transition-all duration-75 ${
                isActive
                  ? 'bg-amber-600 text-white translate-y-0.5'
                  : isRH
                    ? 'bg-[#C95D28] text-white ring-2 ring-amber-300'
                    : isLH
                      ? 'bg-blue-700 text-white ring-2 ring-blue-300'
                      : 'bg-gradient-to-b from-[#2E2623] to-[#14100E] text-[#D6CBC2] hover:from-[#433732]'
              }`}
            >
              {showKbdHints && note.kbd && <span className="hidden sm:inline opacity-80 font-mono">{note.kbd}</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
};
