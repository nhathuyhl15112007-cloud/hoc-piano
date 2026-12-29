import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, FileImage, Upload, ZoomIn, ZoomOut } from 'lucide-react';

interface SheetImageViewerProps {
  title: string;
  defaultImages?: string[];
}

export const SheetImageViewer: React.FC<SheetImageViewerProps> = ({ title, defaultImages = [] }) => {
  const [customImages, setCustomImages] = useState<string[]>([]);
  const [pageIdx, setPageIdx] = useState(0);
  const [zoom, setZoom] = useState(100);

  const images = customImages.length > 0 ? customImages : defaultImages;
  const safeIdx = Math.min(pageIdx, Math.max(0, images.length - 1));

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    const urls = Array.from(files).map((f) => URL.createObjectURL(f));
    setCustomImages(urls);
    setPageIdx(0);
    setZoom(100);
  };

  return (
    <div className="bg-white rounded-xl border border-[#E8DFD1] p-3 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E8DFD1] pb-2.5">
        <div className="flex items-center gap-2 text-xs font-bold text-[#2C221E]">
          <FileImage className="w-4 h-4 text-[#C95D28]" />
          <span>{customImages.length > 0 ? 'Bản nhạc bạn vừa tải lên' : `Bản nhạc gốc: ${title}`}</span>
          {images.length > 0 && (
            <span className="px-2 py-0.5 rounded bg-[#FAF7F0] border border-[#E8DFD1] text-[11px]">
              Trang {safeIdx + 1}/{images.length}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {images.length > 1 && (
            <div className="flex items-center gap-1">
              <button
                type="button"
                disabled={safeIdx === 0}
                onClick={() => setPageIdx((p) => Math.max(0, p - 1))}
                className="p-1.5 rounded-lg bg-[#FAF7F0] border border-[#E8DFD1] disabled:opacity-40"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              {images.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setPageIdx(i)}
                  className={`px-2 py-1 rounded-lg text-[11px] font-bold ${
                    i === safeIdx ? 'bg-[#2C221E] text-[#FBD77C]' : 'bg-[#FAF7F0] border border-[#E8DFD1]'
                  }`}
                >
                  T{i + 1}
                </button>
              ))}
              <button
                type="button"
                disabled={safeIdx >= images.length - 1}
                onClick={() => setPageIdx((p) => Math.min(images.length - 1, p + 1))}
                className="p-1.5 rounded-lg bg-[#FAF7F0] border border-[#E8DFD1] disabled:opacity-40"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(70, z - 15))}
              className="p-1.5 rounded-lg bg-[#FAF7F0] border border-[#E8DFD1]"
              title="Thu nhỏ"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="text-[11px] font-bold w-10 text-center">{zoom}%</span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(180, z + 15))}
              className="p-1.5 rounded-lg bg-[#FAF7F0] border border-[#E8DFD1]"
              title="Phóng to"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>

          <label className="cursor-pointer px-2.5 py-1.5 rounded-lg bg-sky-50 border border-sky-300 text-sky-900 text-[11px] font-bold flex items-center gap-1 hover:bg-sky-100">
            <Upload className="w-3.5 h-3.5" /> Tải bản nhạc khác
            <input type="file" accept="image/*" multiple onChange={handleUpload} className="hidden" />
          </label>
        </div>
      </div>

      {images.length > 0 ? (
        <div className="max-h-[460px] overflow-auto bg-[#FAF7F0] rounded-xl border border-[#E8DFD1] p-2 flex justify-center">
          <img
            src={images[safeIdx]}
            alt={`${title} - Trang ${safeIdx + 1}`}
            style={{ width: `${zoom}%`, maxWidth: 'none' }}
            className="rounded-lg shadow-sm bg-white"
          />
        </div>
      ) : (
        <div className="py-10 text-center text-xs text-[#6B5B53] bg-[#FAF7F0] rounded-xl border border-dashed border-[#E8DFD1]">
          Bài này chưa có ảnh bản nhạc gốc — hãy bấm <strong>"Tải bản nhạc khác"</strong> để nạp ảnh bản nhạc JPG/PNG của riêng bạn!
        </div>
      )}
    </div>
  );
};
