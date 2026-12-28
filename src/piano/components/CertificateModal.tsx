import React from 'react';
import { Award, Printer, X } from 'lucide-react';
import { STAGES } from '../data/curriculum90';

interface CertificateModalProps {
  stageId: 1 | 2 | 3;
  studentName: string;
  completedDays: number;
  totalStars: number;
  onChangeName: (name: string) => void;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  stageId,
  studentName,
  completedDays,
  totalStars,
  onChangeName,
  onClose
}) => {
  const stage = STAGES.find((s) => s.id === stageId)!;
  const today = new Date().toLocaleDateString('vi-VN');

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-[#FAF7F0] rounded-2xl border-4 border-[#C95D28] max-w-xl w-full p-6 sm:p-8 shadow-2xl relative space-y-5 text-center">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 p-1.5 rounded-lg bg-white border border-[#E8DFD1] text-[#6B5B53] hover:text-[#2C221E]"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="w-14 h-14 rounded-2xl bg-[#2C221E] text-[#FBD77C] mx-auto flex items-center justify-center shadow-md">
          <Award className="w-8 h-8" />
        </div>

        <div>
          <div className="text-xs font-extrabold uppercase tracking-widest text-[#C95D28]">
            Chứng Nhận Hoàn Thành Chặng {stageId}
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2C221E] mt-1">
            {stage.name}
          </h2>
        </div>

        <div className="bg-white rounded-xl border border-[#E8DFD1] p-4 space-y-2">
          <div className="text-xs text-[#6B5B53]">Trao tặng học viên</div>
          <input
            type="text"
            value={studentName}
            onChange={(e) => onChangeName(e.target.value)}
            placeholder="Nhập tên của bạn..."
            className="w-full text-center text-xl font-extrabold text-[#C95D28] border-b border-dashed border-[#E8DFD1] pb-1 focus:outline-none focus:border-[#C95D28]"
          />
          <p className="text-xs text-[#4A3B34] pt-1">
            Đã hoàn thành <strong>{completedDays}/30 ngày</strong> với tổng cộng <strong>{totalStars} ★</strong> trong lộ trình Học viện Piano 90 Ngày.
          </p>
        </div>

        <div className="flex items-center justify-between text-xs text-[#6B5B53] pt-2">
          <span>Ngày cấp: {today}</span>
          <span className="font-bold text-[#2C221E]">Học Viện Piano Đệm Hát 90 Ngày</span>
        </div>

        <div className="flex justify-center gap-2 pt-1">
          <button
            type="button"
            onClick={() => window.print()}
            className="px-4 py-2 rounded-xl bg-[#C95D28] hover:bg-[#B24E1E] text-white text-xs font-bold flex items-center gap-1.5 shadow-sm"
          >
            <Printer className="w-4 h-4" /> In / Lưu PDF Chứng Chỉ
          </button>
        </div>
      </div>
    </div>
  );
};
