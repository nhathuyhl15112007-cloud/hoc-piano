import React from 'react';
import { NOTE_MAP } from '../data/notes';
import type { ClefMode } from '../types';

export interface StaffRenderItem {
  rhNotes: string[];
  lhNotes: string[];
  dur?: 'q' | 'h' | 'w' | 'e';
  isRest?: boolean;
  chord?: string;
  label?: string;
  rhFinger?: number;
  lhFinger?: number;
  pedal?: boolean;
}

interface GrandStaffSvgProps {
  clefMode: ClefMode;
  items: StaffRenderItem[];
  activeIndex: number;
  meter?: '4/4' | '3/4' | '2/4';
  showLabels?: boolean;
  showFingers?: boolean;
}

function getBaseNoteY(noteId: string, useBass: boolean): { y: number; ledger: boolean; isSharp: boolean } {
  const isSharp = noteId.includes('#');
  const naturalId = isSharp ? noteId.replace('#', '') : noteId;
  const n = NOTE_MAP[naturalId] || NOTE_MAP[noteId];
  if (!n) return { y: 53, ledger: false, isSharp };
  return {
    y: useBass ? (n.bassStaffY ?? 53) : (n.staffY ?? 53),
    ledger: useBass ? Boolean(n.bassLedger) : Boolean(n.ledger),
    isSharp
  };
}

export const GrandStaffSvg: React.FC<GrandStaffSvgProps> = ({
  clefMode,
  items,
  activeIndex,
  meter = '4/4',
  showLabels = true,
  showFingers = true
}) => {
  const isGrand = clefMode === 'grand';
  const isBassOnly = clefMode === 'bass';
  const [topNum, botNum] = meter.split('/');
  const beatsPerBar = parseInt(topNum, 10) || 4;

  const startX = 108;
  const stepSpacing = 54;
  const width = Math.max(520, startX + items.length * stepSpacing + 32);
  const height = isGrand ? 232 : 132;
  const bassOffset = isGrand ? 102 : 0;

  return (
    <div className="bg-white rounded-xl border border-[#E8DFD1] p-2.5 overflow-x-auto">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto min-w-[460px]" aria-label="Bản nhạc chuẩn Nhạc viện Grand Staff">
        {/* Treble Staff Lines + Clef + Time Signature */}
        {!isBassOnly && (
          <>
            {[28, 42, 56, 70, 84].map((y) => (
              <line key={`t-${y}`} x1="18" y1={y} x2={width - 14} y2={y} stroke="#B7A99A" strokeWidth="1.25" />
            ))}
            <text x="24" y="70" fontSize="44" fill="#2C221E" fontFamily="serif">𝄞</text>
            <text x="64" y="53" fontSize="18" fontWeight="800" fill="#2C221E" fontFamily="serif">{topNum}</text>
            <text x="64" y="76" fontSize="18" fontWeight="800" fill="#2C221E" fontFamily="serif">{botNum}</text>
          </>
        )}

        {/* Bass Staff Lines + Clef + Time Signature */}
        {(isGrand || isBassOnly) && (
          <>
            {[28, 42, 56, 70, 84].map((y) => (
              <line key={`b-${y}`} x1="18" y1={y + bassOffset} x2={width - 14} y2={y + bassOffset} stroke="#B7A99A" strokeWidth="1.25" />
            ))}
            <text x="24" y={67 + bassOffset} fontSize="38" fill="#1E40AF" fontFamily="serif">𝄢</text>
            <text x="64" y={53 + bassOffset} fontSize="18" fontWeight="800" fill="#1E40AF" fontFamily="serif">{topNum}</text>
            <text x="64" y={76 + bassOffset} fontSize="18" fontWeight="800" fill="#1E40AF" fontFamily="serif">{botNum}</text>
          </>
        )}

        {/* Left Grand Staff Brace Line */}
        {isGrand && <line x1="18" y1="28" x2="18" y2={84 + bassOffset} stroke="#2C221E" strokeWidth="2.8" />}

        {/* Final Double Barline */}
        <line x1={width - 20} y1="28" x2={width - 20} y2={isGrand ? 84 + bassOffset : 84} stroke="#2C221E" strokeWidth="1.4" />
        <line x1={width - 14} y1="28" x2={width - 14} y2={isGrand ? 84 + bassOffset : 84} stroke="#2C221E" strokeWidth="3.5" />

        {items.map((item, idx) => {
          const cx = startX + idx * stepSpacing;
          const isCur = idx === activeIndex;
          const isDone = idx < activeIndex;
          const isHollow = item.dur === 'h' || item.dur === 'w';
          const isEighth = item.dur === 'e';
          const showBarline = idx > 0 && idx % beatsPerBar === 0;
          const barNumber = Math.floor(idx / beatsPerBar) + 1;

          return (
            <g key={idx}>
              {/* Measure Barline & Number */}
              {showBarline && (
                <>
                  <line
                    x1={cx - stepSpacing / 2}
                    y1="28"
                    x2={cx - stepSpacing / 2}
                    y2={isGrand ? 84 + bassOffset : 84}
                    stroke="#8C7B70"
                    strokeWidth="1.3"
                  />
                  <text x={cx - stepSpacing / 2 + 4} y="22" fontSize="9" fontWeight="700" fill="#8C7B70">
                    {barNumber}
                  </text>
                </>
              )}

              {/* Active Highlight Column */}
              {isCur && (
                <rect
                  x={cx - 21}
                  y={10}
                  width={42}
                  height={height - 20}
                  rx={8}
                  fill="rgba(251, 215, 124, 0.28)"
                  stroke="#C95D28"
                  strokeWidth="1.4"
                  strokeDasharray="3 2"
                />
              )}

              {/* Chord Symbol above bar */}
              {item.chord && (idx === 0 || items[idx - 1].chord !== item.chord) && (
                <text x={cx} y={17} textAnchor="middle" fontSize="11" fontWeight="800" fill="#B45309">
                  {item.chord}
                </text>
              )}

              {/* Quarter Rest */}
              {item.isRest ? (
                <text
                  x={cx}
                  y={isBassOnly ? 66 : 66}
                  textAnchor="middle"
                  fontSize="30"
                  fill={isCur ? '#C95D28' : '#6B5B53'}
                  fontFamily="serif"
                >
                  𝄽
                </text>
              ) : (
                <>
                  {/* Right Hand / Treble Notes */}
                  {!isBassOnly &&
                    item.rhNotes.map((noteId, nIdx) => {
                      const info = getBaseNoteY(noteId, false);
                      const cy = info.y + 3;
                      const col = isDone ? '#10B981' : isCur ? '#C95D28' : '#2C221E';
                      return (
                        <g key={`rh-${noteId}`}>
                          {info.ledger && <line x1={cx - 12} y1={cy} x2={cx + 12} y2={cy} stroke={col} strokeWidth="1.6" />}
                          {info.isSharp && (
                            <text x={cx - 16} y={cy + 4} fontSize="13" fontWeight="800" fill={col}>
                              ♯
                            </text>
                          )}
                          <ellipse
                            cx={cx}
                            cy={cy}
                            rx="7.2"
                            ry="5.2"
                            transform={`rotate(-15 ${cx} ${cy})`}
                            fill={isHollow ? '#FFFFFF' : col}
                            stroke={col}
                            strokeWidth="1.9"
                          />
                          {item.dur !== 'w' && (
                            <line x1={cx + 6.2} y1={cy} x2={cx + 6.2} y2={cy - 23} stroke={col} strokeWidth="1.7" />
                          )}
                          {isEighth && (
                            <path
                              d={`M ${cx + 6.2} ${cy - 23} Q ${cx + 15} ${cy - 18} ${cx + 12} ${cy - 9}`}
                              fill="none"
                              stroke={col}
                              strokeWidth="1.8"
                            />
                          )}
                          {showFingers && nIdx === 0 && item.rhFinger && (
                            <text x={cx} y={cy - 27} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#C95D28">
                              {item.rhFinger}
                            </text>
                          )}
                        </g>
                      );
                    })}

                  {/* Left Hand / Bass Notes */}
                  {(isGrand || isBassOnly) &&
                    item.lhNotes.map((noteId, nIdx) => {
                      const info = getBaseNoteY(noteId, true);
                      const cy = info.y + 3 + bassOffset;
                      const col = isDone ? '#10B981' : isCur ? '#2563EB' : '#1E3A8A';
                      return (
                        <g key={`lh-${noteId}`}>
                          {info.ledger && <line x1={cx - 12} y1={cy} x2={cx + 12} y2={cy} stroke={col} strokeWidth="1.6" />}
                          {info.isSharp && (
                            <text x={cx - 16} y={cy + 4} fontSize="13" fontWeight="800" fill={col}>
                              ♯
                            </text>
                          )}
                          <ellipse
                            cx={cx}
                            cy={cy}
                            rx="7.2"
                            ry="5.2"
                            transform={`rotate(-15 ${cx} ${cy})`}
                            fill={isHollow ? '#FFFFFF' : col}
                            stroke={col}
                            strokeWidth="1.9"
                          />
                          {item.dur !== 'w' && (
                            <line x1={cx + 6.2} y1={cy} x2={cx + 6.2} y2={cy - 23} stroke={col} strokeWidth="1.7" />
                          )}
                          {isEighth && (
                            <path
                              d={`M ${cx + 6.2} ${cy - 23} Q ${cx + 15} ${cy - 18} ${cx + 12} ${cy - 9}`}
                              fill="none"
                              stroke={col}
                              strokeWidth="1.8"
                            />
                          )}
                          {showFingers && nIdx === 0 && item.lhFinger && (
                            <text x={cx} y={cy + 15} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#2563EB">
                              {item.lhFinger}
                            </text>
                          )}
                        </g>
                      );
                    })}
                </>
              )}

              {/* Pedal Mark */}
              {item.pedal && (
                <text x={cx} y={height - 19} textAnchor="middle" fontSize="10" fontStyle="italic" fontWeight="700" fill="#6B5B53">
                  Ped.
                </text>
              )}

              {/* Lyric / Note Name Label */}
              {showLabels && item.label && (
                <text x={cx} y={height - 5} textAnchor="middle" fontSize="10" fontWeight="700" fill={isCur ? '#C95D28' : '#6B5B53'}>
                  {item.label}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
};
