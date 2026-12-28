import type { NoteDef } from '../types';

export const NOTES_CATALOG: NoteDef[] = [
  // Octave 3 — Tay Trái (Khóa Fa / Bass Clef)
  { id: 'C3',  vn: 'Đô',  intl: 'C',  freq: 130.81, black: false, kbd: 'Z', clef: 'bass', bassStaffY: 74 },
  { id: 'C#3', vn: 'Đô#', intl: 'C#', freq: 138.59, black: true,  kbd: '',  pairGroup: 2, clef: 'bass' },
  { id: 'D3',  vn: 'Rê',  intl: 'D',  freq: 146.83, black: false, kbd: 'X', clef: 'bass', bassStaffY: 67 },
  { id: 'D#3', vn: 'Rê#', intl: 'D#', freq: 155.56, black: true,  kbd: '',  pairGroup: 2, clef: 'bass' },
  { id: 'E3',  vn: 'Mi',  intl: 'E',  freq: 164.81, black: false, kbd: 'C', clef: 'bass', bassStaffY: 60 },
  { id: 'F3',  vn: 'Fa',  intl: 'F',  freq: 174.61, black: false, kbd: 'V', clef: 'bass', bassStaffY: 53 },
  { id: 'F#3', vn: 'Fa#', intl: 'F#', freq: 185.00, black: true,  kbd: '',  pairGroup: 3, clef: 'bass' },
  { id: 'G3',  vn: 'Sol', intl: 'G',  freq: 196.00, black: false, kbd: 'B', clef: 'bass', bassStaffY: 46 },
  { id: 'G#3', vn: 'Sol#',intl: 'G#', freq: 207.65, black: true,  kbd: '',  pairGroup: 3, clef: 'bass' },
  { id: 'A3',  vn: 'La',  intl: 'A',  freq: 220.00, black: false, kbd: 'N', clef: 'bass', bassStaffY: 39 },
  { id: 'A#3', vn: 'La#', intl: 'A#', freq: 233.08, black: true,  kbd: '',  pairGroup: 3, clef: 'bass' },
  { id: 'B3',  vn: 'Si',  intl: 'B',  freq: 246.94, black: false, kbd: 'M', clef: 'bass', bassStaffY: 32 },

  // Octave 4 — Đô giữa (Middle C) & Khóa Sol (Treble Clef)
  { id: 'C4',  vn: 'Đô',  intl: 'C',  freq: 261.63, black: false, kbd: 'A', clef: 'treble', staffY: 74, ledger: true, bassStaffY: 25, bassLedger: true },
  { id: 'C#4', vn: 'Đô#', intl: 'C#', freq: 277.18, black: true,  kbd: 'W', pairGroup: 2, clef: 'treble' },
  { id: 'D4',  vn: 'Rê',  intl: 'D',  freq: 293.66, black: false, kbd: 'S', clef: 'treble', staffY: 67 },
  { id: 'D#4', vn: 'Rê#', intl: 'D#', freq: 311.13, black: true,  kbd: 'E', pairGroup: 2, clef: 'treble' },
  { id: 'E4',  vn: 'Mi',  intl: 'E',  freq: 329.63, black: false, kbd: 'D', clef: 'treble', staffY: 60 },
  { id: 'F4',  vn: 'Fa',  intl: 'F',  freq: 349.23, black: false, kbd: 'F', clef: 'treble', staffY: 53 },
  { id: 'F#4', vn: 'Fa#', intl: 'F#', freq: 369.99, black: true,  kbd: 'T', pairGroup: 3, clef: 'treble' },
  { id: 'G4',  vn: 'Sol', intl: 'G',  freq: 392.00, black: false, kbd: 'G', clef: 'treble', staffY: 46 },
  { id: 'G#4', vn: 'Sol#',intl: 'G#', freq: 415.30, black: true,  kbd: 'Y', pairGroup: 3, clef: 'treble' },
  { id: 'A4',  vn: 'La',  intl: 'A',  freq: 440.00, black: false, kbd: 'H', clef: 'treble', staffY: 39 },
  { id: 'A#4', vn: 'La#', intl: 'A#', freq: 466.16, black: true,  kbd: 'U', pairGroup: 3, clef: 'treble' },
  { id: 'B4',  vn: 'Si',  intl: 'B',  freq: 493.88, black: false, kbd: 'J', clef: 'treble', staffY: 32 },

  // Octave 5 & C6
  { id: 'C5',  vn: 'Đô',  intl: 'C',  freq: 523.25, black: false, kbd: 'K', clef: 'treble', staffY: 25 },
  { id: 'C#5', vn: 'Đô#', intl: 'C#', freq: 554.37, black: true,  kbd: 'O', pairGroup: 2, clef: 'treble' },
  { id: 'D5',  vn: 'Rê',  intl: 'D',  freq: 587.33, black: false, kbd: 'L', clef: 'treble', staffY: 18 },
  { id: 'D#5', vn: 'Rê#', intl: 'D#', freq: 622.25, black: true,  kbd: 'P', pairGroup: 2, clef: 'treble' },
  { id: 'E5',  vn: 'Mi',  intl: 'E',  freq: 659.25, black: false, kbd: ';', clef: 'treble', staffY: 11 },
  { id: 'F5',  vn: 'Fa',  intl: 'F',  freq: 698.46, black: false, kbd: "'", clef: 'treble', staffY: 4 },
  { id: 'F#5', vn: 'Fa#', intl: 'F#', freq: 739.99, black: true,  kbd: '',  pairGroup: 3, clef: 'treble' },
  { id: 'G5',  vn: 'Sol', intl: 'G',  freq: 783.99, black: false, kbd: '',  clef: 'treble' },
  { id: 'G#5', vn: 'Sol#',intl: 'G#', freq: 830.61, black: true,  kbd: '',  pairGroup: 3, clef: 'treble' },
  { id: 'A5',  vn: 'La',  intl: 'A',  freq: 880.00, black: false, kbd: '',  clef: 'treble' },
  { id: 'A#5', vn: 'La#', intl: 'A#', freq: 932.33, black: true,  kbd: '',  pairGroup: 3, clef: 'treble' },
  { id: 'B5',  vn: 'Si',  intl: 'B',  freq: 987.77, black: false, kbd: '',  clef: 'treble' },
  { id: 'C6',  vn: 'Đô',  intl: 'C',  freq: 1046.50, black: false, kbd: '', clef: 'treble' }
];

export const NOTE_MAP: Record<string, NoteDef> = Object.fromEntries(
  NOTES_CATALOG.map((n) => [n.id, n])
);

export const CHORD_LIBRARY: Record<string, { name: string; vn: string; color: string; bass: number; inv: string[][]; tip: string }> = {
  C:     { name: 'C',     vn: 'Đô trưởng',   color: '#C95D28', bass: 130.81, inv: [['C4','E4','G4'], ['E4','G4','C5'], ['G4','C5','E5']], tip: 'Hợp âm chủ sáng sủa, vui tươi — nền tảng giọng Đô trưởng.' },
  Am:    { name: 'Am',    vn: 'La thứ',      color: '#7C3AED', bass: 220.00, inv: [['A4','C5','E5'], ['C4','E4','A4'], ['E4','A4','C5']], tip: 'Hợp âm thứ sâu lắng, tình cảm — song song với C.' },
  F:     { name: 'F',     vn: 'Fa trưởng',   color: '#059669', bass: 174.61, inv: [['F4','A4','C5'], ['A4','C5','F5'], ['C4','F4','A4']], tip: 'Ấm áp, mở rộng không gian điệp khúc.' },
  G:     { name: 'G',     vn: 'Sol trưởng',  color: '#D97706', bass: 196.00, inv: [['G4','B4','D5'], ['B4','D5','G5'], ['D4','G4','B4']], tip: 'Tạo lực đẩy mạnh mẽ kéo về hợp âm chủ C.' },
  Dm:    { name: 'Dm',    vn: 'Rê thứ',      color: '#0284C7', bass: 146.83, inv: [['D4','F4','A4'], ['F4','A4','D5'], ['A4','D5','F5']], tip: 'Rất hay đứng trước G hoặc G7 để tạo vòng 2–5–1.' },
  Em:    { name: 'Em',    vn: 'Mi thứ',      color: '#4F46E5', bass: 164.81, inv: [['E4','G4','B4'], ['G4','B4','E5'], ['B4','E5','G5']], tip: 'Mềm mại, thường nằm ở giữa vòng Canon (C–G–Am–Em).' },
  G7:    { name: 'G7',    vn: 'Sol bảy',     color: '#B45309', bass: 196.00, inv: [['G4','B4','D5','F5'], ['B4','D5','F5','G5'], ['D4','F4','G4','B4']], tip: 'Thêm nốt Fa vào G tạo sức hút cực mạnh quay về C.' },
  Cmaj7: { name: 'Cmaj7', vn: 'Đô trưởng 7', color: '#BE185D', bass: 130.81, inv: [['C4','E4','G4','B4'], ['E4','G4','B4','C5'], ['G4','B4','C5','E5']], tip: 'Màu âm mơ màng, cực kỳ hiện đại cho nhạc Ballad / Lo-fi.' },
  Fmaj7: { name: 'Fmaj7', vn: 'Fa trưởng 7', color: '#0F766E', bass: 174.61, inv: [['F4','A4','C5','E5'], ['A4','C5','E5','F5'], ['C4','E4','F4','A4']], tip: 'Thay thế hợp âm F để nghe bay bổng, giàu cảm xúc hơn.' },
  E7:    { name: 'E7',    vn: 'Mi bảy',      color: '#9333EA', bass: 164.81, inv: [['E4','G#4','B4','D5'], ['G#4','B4','D5','E5'], ['B4','D5','E5','G#5']], tip: 'Có phím đen Sol# — tạo lực hút rất hay khi dẫn về Am!' }
};
