import React from 'react';

interface HandPostureGuideProps {
  activeLhFinger?: number;
  activeRhFinger?: number;
  postureNote: string;
}

const LH_FINGERS = [
  { num: 5, label: 'Út', x: 24, y: 42 },
  { num: 4, label: 'Áp út', x: 46, y: 26 },
  { num: 3, label: 'Giữa', x: 70, y: 20 },
  { num: 2, label: 'Trỏ', x: 94, y: 28 },
  { num: 1, label: 'Cái', x: 118, y: 58 }
];

const RH_FINGERS = [
  { num: 1, label: 'Cái', x: 22, y: 58 },
  { num: 2, label: 'Trỏ', x: 46, y: 28 },
  { num: 3, label: 'Giữa', x: 70, y: 20 },
  { num: 4, label: 'Áp út', x: 94, y: 26 },
  { num: 5, label: 'Út', x: 116, y: 42 }
];

export const HandPostureGuide: React.FC<HandPostureGuideProps> = ({
  activeLhFinger,
  activeRhFinger,
  postureNote
}) => {
  return (
    <div className="bg-[#FAF7F0] rounded-xl border border-[#E8DFD1] p-3 flex flex-col sm:flex-row items-center justify-between gap-3">
      <div className="flex items-center gap-4">
        {/* Left Hand SVG */}
        <div className="text-center">
          <div className="text-[10px] font-bold text-blue-700 uppercase mb-1">Tay Trái (Bass)</div>
          <svg viewBox="0 0 140 90" className="w-28 h-16">
            <rect x="34" y="48" width="72" height="36" rx="16" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.5" />
            {LH_FINGERS.map((f) => {
              const active = activeLhFinger === f.num;
              return (
                <g key={f.num}>
                  <line x1={f.x} y1={f.y + 8} x2={70} y2={68} stroke={active ? '#2563EB' : '#BFDBFE'} strokeWidth="6" strokeLinecap="round" />
                  <circle cx={f.x} cy={f.y} r="11" fill={active ? '#2563EB' : '#FFFFFF'} stroke={active ? '#1D4ED8' : '#93C5FD'} strokeWidth="2" />
                  <text x={f.x} y={f.y + 4} textAnchor="middle" fontSize="11" fontWeight="800" fill={active ? '#FFFFFF' : '#1E40AF'}>
                    {f.num}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Right Hand SVG */}
        <div className="text-center">
          <div className="text-[10px] font-bold text-[#C95D28] uppercase mb-1">Tay Phải (Giai điệu)</div>
          <svg viewBox="0 0 140 90" className="w-28 h-16">
            <rect x="34" y="48" width="72" height="36" rx="16" fill="#FFF7ED" stroke="#FDBA74" strokeWidth="1.5" />
            {RH_FINGERS.map((f) => {
              const active = activeRhFinger === f.num;
              return (
                <g key={f.num}>
                  <line x1={f.x} y1={f.y + 8} x2={70} y2={68} stroke={active ? '#C95D28' : '#FED7AA'} strokeWidth="6" strokeLinecap="round" />
                  <circle cx={f.x} cy={f.y} r="11" fill={active ? '#C95D28' : '#FFFFFF'} stroke={active ? '#9A3412' : '#FDBA74'} strokeWidth="2" />
                  <text x={f.x} y={f.y + 4} textAnchor="middle" fontSize="11" fontWeight="800" fill={active ? '#FFFFFF' : '#9A3412'}>
                    {f.num}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      <div className="flex-1 text-xs text-[#4A3B34] bg-white rounded-lg border border-[#E8DFD1] p-2.5 leading-relaxed">
        <div className="font-bold text-[#2C221E] mb-0.5">🖐️ Hướng dẫn thế tay & tư thế:</div>
        <p>{postureNote}</p>
      </div>
    </div>
  );
};
