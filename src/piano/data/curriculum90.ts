import type { DailyLesson, LessonNoteItem } from '../types';

export const STAGES = [
  {
    id: 1 as const,
    name: 'Chặng 1: Nhập Môn & Đọc Bản Nhạc',
    daysRange: 'Ngày 1 – 30',
    subtitle: 'Định vị bàn phím, đọc Khóa Sol (Landmark + Quãng), Trường độ, Khóa Fa và Khuông kép 2 tay',
    color: '#0284C7',
    bgClass: 'bg-sky-50 border-sky-200 text-sky-900',
    badgeClass: 'bg-sky-600 text-white'
  },
  {
    id: 2 as const,
    name: 'Chặng 2: Đệm Hát & 2 Tay Cơ Bản',
    daysRange: 'Ngày 31 – 60',
    subtitle: 'Thuần thục 6 hợp âm giọng Đô, hợp âm màu (maj7/7), thế đảo và các điệu Ballad, Valse, Pop',
    color: '#7C3AED',
    bgClass: 'bg-violet-50 border-violet-200 text-violet-900',
    badgeClass: 'bg-violet-600 text-white'
  },
  {
    id: 3 as const,
    name: 'Chặng 3: Biểu Diễn & Thực Chiến Bài Hát',
    daysRange: 'Ngày 61 – 90',
    subtitle: 'Ghép 2 tay hoàn chỉnh Intro–Verse–Chorus–Ending, kỹ thuật Pedal, sắc thái và 20 bài Nhạc Việt / Cổ điển',
    color: '#C95D28',
    bgClass: 'bg-amber-50 border-amber-300 text-amber-950',
    badgeClass: 'bg-[#C95D28] text-white'
  }
];

interface DaySeed {
  title: string;
  method: string;
  clefMode: 'treble' | 'bass' | 'grand';
  bpm: number;
  theory: string;
  tip: string;
  postureNote: string;
  items: LessonNoteItem[];
  recommendedSongId?: string;
}

const STAGE1_SEEDS: DaySeed[] = [
  {
    title: 'Mốc vàng Khóa Sol: Đô giữa (C4) & Sol (G4)',
    method: 'Landmark Notes',
    clefMode: 'treble',
    bpm: 66,
    theory: 'Đừng đếm từng dòng kẻ! Nhớ 2 mốc cố định: Đô giữa (C4) có gạch phụ xuyên qua ở dưới khuông; Sol (G4) nằm trên dòng kẻ số 2.',
    tip: 'Nhìn gạch phụ → bấm Đô (C4). Nhìn dòng kẻ 2 → bấm Sol (G4).',
    postureNote: 'Thả lỏng vai, cong nhẹ các đốt ngón tay như đang cầm quả bóng nhỏ.',
    items: [
      { notes: ['C4'], dur: 'q', hand: 'RH', rhFinger: 1 }, { notes: ['G4'], dur: 'q', hand: 'RH', rhFinger: 5 },
      { notes: ['C4'], dur: 'q', hand: 'RH', rhFinger: 1 }, { notes: ['C4'], dur: 'q', hand: 'RH', rhFinger: 1 },
      { notes: ['G4'], dur: 'q', hand: 'RH', rhFinger: 5 }, { notes: ['C4'], dur: 'h', hand: 'RH', rhFinger: 1 }
    ]
  },
  {
    title: 'Đọc liền bậc đi lên & xuống: C4 – D4 – E4',
    method: 'Step Reading',
    clefMode: 'treble',
    bpm: 68,
    theory: 'Nốt đi từ dòng lên khe ngay sát nhau = bước liền bậc (Quãng 2), trên đàn chỉ cần bấm phím trắng kế tiếp.',
    tip: 'Rê (D4) lơ lửng ngay dưới dòng 1; Mi (E4) nằm ngay trên dòng 1.',
    postureNote: 'Dùng ngón 1 (Đô), ngón 2 (Rê), ngón 3 (Mi) — không nhấc cổ tay quá cao.',
    items: [
      { notes: ['C4'], dur: 'q', hand: 'RH', rhFinger: 1 }, { notes: ['D4'], dur: 'q', hand: 'RH', rhFinger: 2 },
      { notes: ['E4'], dur: 'q', hand: 'RH', rhFinger: 3 }, { notes: ['D4'], dur: 'q', hand: 'RH', rhFinger: 2 },
      { notes: ['C4'], dur: 'q', hand: 'RH', rhFinger: 1 }, { notes: ['E4'], dur: 'h', hand: 'RH', rhFinger: 3 }
    ]
  },
  {
    title: 'Trường độ nốt: Đen (1), Trắng (2), Tròn (4)',
    method: 'Rhythm Reading',
    clefMode: 'treble',
    bpm: 70,
    theory: 'Nốt Đen (tô đặc) = 1 phách; Nốt Trắng (đầu rỗng, có đuôi) = 2 phách; Nốt Tròn (đầu rỗng, không đuôi) = 4 phách.',
    tip: 'Đếm đều "1 – 2 – 3 – 4" trong đầu, ngân dài hơn ở các nốt đầu rỗng.',
    postureNote: 'Giữ đầu ngón tay bám phím nhẹ nhàng khi ngân nốt trắng và nốt tròn.',
    items: [
      { notes: ['C4'], dur: 'q', hand: 'RH', rhFinger: 1 }, { notes: ['D4'], dur: 'q', hand: 'RH', rhFinger: 2 },
      { notes: ['E4'], dur: 'h', hand: 'RH', rhFinger: 3 }, { notes: ['D4'], dur: 'q', hand: 'RH', rhFinger: 2 },
      { notes: ['E4'], dur: 'q', hand: 'RH', rhFinger: 3 }, { notes: ['C4'], dur: 'w', hand: 'RH', rhFinger: 1 }
    ]
  },
  {
    title: '5 nốt Khóa Sol hoàn chỉnh: C4 – G4',
    method: '5-Finger Position',
    clefMode: 'treble',
    bpm: 72,
    theory: 'Thêm Fa (F4) nằm ở khe thứ nhất (giữa dòng 1 Mi và dòng 2 Sol). Đặt sẵn 5 ngón tay phải vào C4–G4.',
    tip: 'Dùng mốc Sol (dòng 2) để nhận ra ngay Fa nằm sát dưới Sol.',
    postureNote: 'Ngón 4 (Fa) thường yếu — nhấc nhẹ đầu ngón 4 trước khi bấm.',
    items: [
      { notes: ['C4'], dur: 'q', hand: 'RH', rhFinger: 1 }, { notes: ['E4'], dur: 'q', hand: 'RH', rhFinger: 3 },
      { notes: ['F4'], dur: 'q', hand: 'RH', rhFinger: 4 }, { notes: ['G4'], dur: 'q', hand: 'RH', rhFinger: 5 },
      { notes: ['F4'], dur: 'q', hand: 'RH', rhFinger: 4 }, { notes: ['E4'], dur: 'q', hand: 'RH', rhFinger: 3 },
      { notes: ['D4'], dur: 'q', hand: 'RH', rhFinger: 2 }, { notes: ['C4'], dur: 'h', hand: 'RH', rhFinger: 1 }
    ]
  },
  {
    title: 'Đọc nhanh theo Quãng 3 (Dòng → Dòng / Khe → Khe)',
    method: 'Interval Reading',
    clefMode: 'treble',
    bpm: 74,
    theory: 'Hai nốt cùng nằm trên dòng liên tiếp (C4→E4→G4) hoặc cùng trong khe liên tiếp (D4→F4) = nhảy cách 1 phím trắng.',
    tip: 'Thấy Dòng→Dòng: bỏ 1 phím. Thấy Dòng→Khe: bấm phím kế bên.',
    postureNote: 'Mắt nhìn trước 1 nốt để ngón tay chuẩn bị sẵn.',
    items: [
      { notes: ['C4'], dur: 'q', hand: 'RH', rhFinger: 1 }, { notes: ['E4'], dur: 'q', hand: 'RH', rhFinger: 3 },
      { notes: ['G4'], dur: 'q', hand: 'RH', rhFinger: 5 }, { notes: ['E4'], dur: 'q', hand: 'RH', rhFinger: 3 },
      { notes: ['D4'], dur: 'q', hand: 'RH', rhFinger: 2 }, { notes: ['F4'], dur: 'q', hand: 'RH', rhFinger: 4 },
      { notes: ['C4'], dur: 'h', hand: 'RH', rhFinger: 1 }
    ]
  },
  {
    title: 'Mở rộng lên Đô cao (C5) & Kỹ thuật luồn ngón cái',
    method: 'Thumb-Under + C5',
    clefMode: 'treble',
    bpm: 74,
    theory: 'Mốc Landmark thứ 3: C5 nằm ở khe thứ 3. Khi chạy lên từ C4→C5, luồn ngón cái (1) xuống dưới ngón 3 tại phím Fa.',
    tip: 'Đô(1)–Rê(2)–Mi(3) → luồn ngón 1 bấm Fa → Sol(2)–La(3)–Si(4)–Đô(5).',
    postureNote: 'Xoay nhẹ cổ tay theo hướng đi lên khi luồn ngón cái, không giật khuỷu tay.',
    items: [
      { notes: ['C4'], dur: 'q', hand: 'RH', rhFinger: 1 }, { notes: ['D4'], dur: 'q', hand: 'RH', rhFinger: 2 },
      { notes: ['E4'], dur: 'q', hand: 'RH', rhFinger: 3 }, { notes: ['F4'], dur: 'q', hand: 'RH', rhFinger: 1 },
      { notes: ['G4'], dur: 'q', hand: 'RH', rhFinger: 2 }, { notes: ['A4'], dur: 'q', hand: 'RH', rhFinger: 3 },
      { notes: ['B4'], dur: 'q', hand: 'RH', rhFinger: 4 }, { notes: ['C5'], dur: 'h', hand: 'RH', rhFinger: 5 }
    ],
    recommendedSongId: 'ode-to-joy'
  },
  {
    title: 'Mốc vàng Khóa Fa (Tay trái): Fa (F3) & Đô trầm (C3)',
    method: 'Bass Landmark',
    clefMode: 'bass',
    bpm: 68,
    theory: 'Khóa Fa dùng cho tay trái (C3–B3). Hai dấu chấm kẹp dòng 4 = Fa (F3); khe 2 = Đô trầm (C3).',
    tip: 'Phím máy tính tay trái là hàng dưới: Z(C3) X(D3) C(E3) V(F3) B(G3) N(A3) M(B3).',
    postureNote: 'Tay trái đặt ngón út (5) vào C3, ngón trỏ (2) vào F3.',
    items: [
      { notes: ['C3'], dur: 'q', hand: 'LH', lhFinger: 5 }, { notes: ['F3'], dur: 'q', hand: 'LH', lhFinger: 2 },
      { notes: ['C3'], dur: 'q', hand: 'LH', lhFinger: 5 }, { notes: ['G3'], dur: 'q', hand: 'LH', lhFinger: 1 },
      { notes: ['F3'], dur: 'h', hand: 'LH', lhFinger: 2 }, { notes: ['C3'], dur: 'h', hand: 'LH', lhFinger: 5 }
    ]
  },
  {
    title: '4 Nốt Bass Vàng của Nhạc Việt: C3 – G3 – A3 – F3',
    method: 'Pop Bass Reading',
    clefMode: 'bass',
    bpm: 72,
    theory: 'Đây là 4 nốt gốc tay trái xuất hiện trong hơn 70% bài nhạc Pop/Ballad Việt Nam.',
    tip: 'Đọc vị trí: C3 (khe 2) → G3 (khe 4) → A3 (dòng 5) → F3 (dòng 4).',
    postureNote: 'Ấn dứt khoát bằng đầu ngón tay trái để tiếng Bass vang ấm.',
    items: [
      { notes: ['C3'], dur: 'h', hand: 'LH', lhFinger: 5 }, { notes: ['G3'], dur: 'h', hand: 'LH', lhFinger: 2 },
      { notes: ['A3'], dur: 'h', hand: 'LH', lhFinger: 1 }, { notes: ['F3'], dur: 'h', hand: 'LH', lhFinger: 3 },
      { notes: ['C3'], dur: 'q', hand: 'LH', lhFinger: 5 }, { notes: ['G3'], dur: 'q', hand: 'LH', lhFinger: 2 },
      { notes: ['A3'], dur: 'q', hand: 'LH', lhFinger: 1 }, { notes: ['F3'], dur: 'h', hand: 'LH', lhFinger: 3 }
    ]
  },
  {
    title: 'Đọc Khuông Kép (Grand Staff): Tay Trái hỏi – Tay Phải đáp',
    method: 'Grand Staff Alternation',
    clefMode: 'grand',
    bpm: 74,
    theory: 'Bản nhạc Piano thật gồm 2 khuông nối nhau: Khuông trên = Tay phải (màu cam), Khuông dưới = Tay trái (màu xanh dương).',
    tip: 'Nhìn nhanh xem nốt ở khuông trên hay dưới để phản xạ đúng tay.',
    postureNote: 'Đặt cả 2 tay sẵn sàng trên đàn: Trái ở C3–G3, Phải ở C4–G4.',
    items: [
      { notes: ['C3'], dur: 'q', hand: 'LH', lhFinger: 5 }, { notes: ['E4'], dur: 'q', hand: 'RH', rhFinger: 3 },
      { notes: ['G3'], dur: 'q', hand: 'LH', lhFinger: 2 }, { notes: ['D4'], dur: 'q', hand: 'RH', rhFinger: 2 },
      { notes: ['A3'], dur: 'q', hand: 'LH', lhFinger: 1 }, { notes: ['C4'], dur: 'q', hand: 'RH', rhFinger: 1 },
      { notes: ['F3'], dur: 'q', hand: 'LH', lhFinger: 3 }, { notes: ['C4'], dur: 'h', hand: 'RH', rhFinger: 1 }
    ]
  },
  {
    title: 'Ghép 2 Tay Song Song trên Grand Staff',
    method: '2-Hand Sync',
    clefMode: 'grand',
    bpm: 76,
    theory: 'Khi nốt Khóa Fa và nốt Khóa Sol thẳng hàng dọc với nhau, hãy bấm đồng thời cả 2 tay để tạo hòa âm đầy đặn.',
    tip: 'Bấm chậm và chắc: Tay trái giữ Bass, tay phải vang giai điệu rõ hơn một chút.',
    postureNote: 'Giữ hai cổ tay ngang bằng nhau, không gồng vai khi bấm cùng lúc.',
    items: [
      { notes: ['C3', 'E4'], dur: 'h', hand: 'BOTH', lhFinger: 5, rhFinger: 3, label: 'C3+E4' },
      { notes: ['G3', 'D4'], dur: 'h', hand: 'BOTH', lhFinger: 2, rhFinger: 2, label: 'G3+D4' },
      { notes: ['A3', 'C4'], dur: 'h', hand: 'BOTH', lhFinger: 1, rhFinger: 1, label: 'A3+C4' },
      { notes: ['F3', 'F4'], dur: 'h', hand: 'BOTH', lhFinger: 3, rhFinger: 4, label: 'F3+F4' },
      { notes: ['G3', 'G4'], dur: 'h', hand: 'BOTH', lhFinger: 2, rhFinger: 5, label: 'G3+G4' },
      { notes: ['C3', 'C4'], dur: 'w', hand: 'BOTH', lhFinger: 5, rhFinger: 1, label: 'C3+C4' }
    ],
    recommendedSongId: 'ode-to-joy'
  }
];

const STAGE2_SEEDS: DaySeed[] = [
  {
    title: 'Hợp âm C – Am – F – G (Quy tắc 1–3–5)',
    method: '4 Hợp Âm Vàng',
    clefMode: 'grand',
    bpm: 76,
    theory: 'Mọi hợp âm 3 nốt cơ bản đều bấm cách nhau 1 phím trắng (ngón 1–3–5 tay phải) kết hợp nốt gốc ở tay trái.',
    tip: 'C (Đô–Mi–Sol) → Am (La–Đô–Mi) → F (Fa–La–Đô) → G (Sol–Si–Rê).',
    postureNote: 'Giữ khung bàn tay hình chữ U cố định khi trượt từ F sang G.',
    items: [
      { notes: ['C3', 'C4', 'E4', 'G4'], dur: 'h', hand: 'BOTH', lhFinger: 5, rhFinger: 1, label: 'C' },
      { notes: ['A3', 'A4', 'C5'], dur: 'h', hand: 'BOTH', lhFinger: 1, rhFinger: 1, label: 'Am' },
      { notes: ['F3', 'F4', 'A4', 'C5'], dur: 'h', hand: 'BOTH', lhFinger: 3, rhFinger: 1, label: 'F' },
      { notes: ['G3', 'G4', 'B4', 'D5'], dur: 'h', hand: 'BOTH', lhFinger: 2, rhFinger: 1, label: 'G' }
    ],
    recommendedSongId: 'vpop-nang-som'
  },
  {
    title: 'Thế đảo hợp âm: Chuyển C → F không cần nhảy tay',
    method: 'Voice Leading',
    clefMode: 'grand',
    bpm: 78,
    theory: 'Thay vì nhảy cả bàn tay lên F4–A4–C5, giữ nguyên nốt Đô (C4) và chỉ nhích 2 ngón trên sang F4–A4 (Thế đảo 2 của F)!',
    tip: 'C (C4–E4–G4) → F đảo 2 (C4–F4–A4): ngón cái giữ nguyên phím Đô!',
    postureNote: 'Bàn tay gần như đứng yên — đây là bí quyết đệm hát mượt như nghệ sĩ.',
    items: [
      { notes: ['C3', 'C4', 'E4', 'G4'], dur: 'h', hand: 'BOTH', lhFinger: 5, rhFinger: 1, label: 'C gốc' },
      { notes: ['F3', 'C4', 'F4', 'A4'], dur: 'h', hand: 'BOTH', lhFinger: 3, rhFinger: 1, label: 'F đảo 2' },
      { notes: ['G3', 'B4', 'D5'], dur: 'h', hand: 'BOTH', lhFinger: 2, rhFinger: 2, label: 'G' },
      { notes: ['C3', 'C4', 'E4', 'G4'], dur: 'w', hand: 'BOTH', lhFinger: 5, rhFinger: 1, label: 'C gốc' }
    ],
    recommendedSongId: 'vpop-mua-thu'
  },
  {
    title: 'Mở rộng Dm & Em — Trọn bộ 6 hợp âm giọng Đô',
    method: 'Diatonic Chords',
    clefMode: 'grand',
    bpm: 78,
    theory: 'Thêm Rê thứ (Dm: D–F–A) và Mi thứ (Em: E–G–B) để chơi được vòng Canon và mọi bản Ballad Việt sâu lắng.',
    tip: 'Vòng Canon: C → G → Am → Em → F → C → Dm → G.',
    postureNote: 'Luyện chuyển Em → F bằng cách trượt cả 3 ngón sang phải đúng 1 phím trắng.',
    items: [
      { notes: ['C3', 'E4', 'G4'], dur: 'h', hand: 'BOTH', lhFinger: 5, rhFinger: 3, label: 'C' },
      { notes: ['E3', 'E4', 'G4', 'B4'], dur: 'h', hand: 'BOTH', lhFinger: 3, rhFinger: 1, label: 'Em' },
      { notes: ['D3', 'D4', 'F4', 'A4'], dur: 'h', hand: 'BOTH', lhFinger: 4, rhFinger: 1, label: 'Dm' },
      { notes: ['G3', 'G4', 'B4', 'D5'], dur: 'h', hand: 'BOTH', lhFinger: 2, rhFinger: 1, label: 'G' }
    ],
    recommendedSongId: 'canon-in-c'
  },
  {
    title: 'Điệu Valse 3/4 (Bùm – Chát – Chát) 2 tay',
    method: 'Valse 3/4',
    clefMode: 'grand',
    bpm: 92,
    theory: 'Phách 1 tay trái đánh nốt Bass (Bùm), phách 2 và 3 tay phải chập nhẹ hợp âm (Chát – Chát).',
    tip: 'Đếm "1 – 2 – 3 | 1 – 2 – 3", nhấn nhẹ phách 1 cho êm ái.',
    postureNote: 'Cổ tay phải nhún nhẹ theo nhịp 2–3 để tiếng đàn có độ nảy.',
    items: [
      { notes: ['C3'], dur: 'q', hand: 'LH', lhFinger: 5, label: 'Bùm' },
      { notes: ['C4', 'E4', 'G4'], dur: 'q', hand: 'RH', rhFinger: 1, label: 'Chát' },
      { notes: ['C4', 'E4', 'G4'], dur: 'q', hand: 'RH', rhFinger: 1, label: 'Chát' },
      { notes: ['G3'], dur: 'q', hand: 'LH', lhFinger: 2, label: 'Bùm' },
      { notes: ['G4', 'B4', 'D5'], dur: 'q', hand: 'RH', rhFinger: 1, label: 'Chát' },
      { notes: ['G4', 'B4', 'D5'], dur: 'q', hand: 'RH', rhFinger: 1, label: 'Chát' }
    ],
    recommendedSongId: 'birthday-valse'
  },
  {
    title: 'Hợp âm màu Ballad: Cmaj7 & Fmaj7',
    method: 'Color Chords',
    clefMode: 'grand',
    bpm: 74,
    theory: 'Thêm nốt bậc 7 vào hợp âm trưởng (Cmaj7 = C–E–G–B; Fmaj7 = F–A–C–E) giúp bản đệm hát nghe sang trọng, bay bổng kiểu Indie/Lo-fi.',
    tip: 'Bật Pedal ngân tiếng để nghe sự hòa quyện tuyệt đẹp của hợp âm 7.',
    postureNote: 'Dùng ngón 1–2–3–5 tay phải để bấm gọn 4 nốt không bị căng tay.',
    items: [
      { notes: ['C3', 'E4', 'G4', 'B4'], dur: 'h', hand: 'BOTH', lhFinger: 5, rhFinger: 1, label: 'Cmaj7' },
      { notes: ['F3', 'A4', 'C5', 'E5'], dur: 'h', hand: 'BOTH', lhFinger: 3, rhFinger: 1, label: 'Fmaj7' },
      { notes: ['D3', 'F4', 'A4', 'C5'], dur: 'h', hand: 'BOTH', lhFinger: 4, rhFinger: 1, label: 'Dm7' },
      { notes: ['G3', 'G4', 'B4', 'D5'], dur: 'h', hand: 'BOTH', lhFinger: 2, rhFinger: 1, label: 'G' }
    ],
    recommendedSongId: 'vpop-chieu-mua'
  }
];

const STAGE3_SEEDS: DaySeed[] = [
  {
    title: 'Kỹ thuật rải Tay Trái 1–5–8 cho Ballad Việt',
    method: 'Ballad Arpeggio LH',
    clefMode: 'grand',
    bpm: 76,
    theory: 'Thay vì chỉ bấm 1 nốt Bass, tay trái rải 3 nốt gốc–quãng 5–quãng 8 (VD: C3 → G3 → C4) tạo nền đệm dày và giàu cảm xúc.',
    tip: 'Ngón 5 (C3) → Ngón 2 (G3) → Ngón 1 (C4), giữ Pedal ngân suốt 1 ô nhịp.',
    postureNote: 'Xoay nhẹ cẳng tay trái từ trái sang phải theo chiều rải nốt.',
    items: [
      { notes: ['C3'], dur: 'q', hand: 'LH', lhFinger: 5, label: '1' },
      { notes: ['G3'], dur: 'q', hand: 'LH', lhFinger: 2, label: '5' },
      { notes: ['C4', 'E4'], dur: 'h', hand: 'BOTH', lhFinger: 1, rhFinger: 3, label: '8+Mi' },
      { notes: ['F3'], dur: 'q', hand: 'LH', lhFinger: 5, label: '1' },
      { notes: ['C4', 'A4'], dur: 'h', hand: 'BOTH', lhFinger: 1, rhFinger: 3, label: '5+La' }
    ],
    recommendedSongId: 'vpop-em-cua-ngay-xua'
  },
  {
    title: 'Câu Intro & Fill-in (Câu lót) nối giữa 2 đoạn hát',
    method: 'Intro & Fill-in',
    clefMode: 'grand',
    bpm: 78,
    theory: 'Khi ca sĩ nghỉ lấy hơi ở cuối câu, tay phải chạy 3–4 nốt nối trên thang âm Đô trưởng (E4→F4→G4→C5) để dẫn sang điệp khúc.',
    tip: 'Đánh câu lót nhỏ dần (diminuendo) hoặc to dần (crescendo) vào điệp khúc.',
    postureNote: 'Thả lỏng cổ tay phải để các nốt câu lót lướt mượt mà.',
    items: [
      { notes: ['C3', 'E4'], dur: 'q', hand: 'BOTH', lhFinger: 5, rhFinger: 1 },
      { notes: ['F4'], dur: 'q', hand: 'RH', rhFinger: 2 },
      { notes: ['G4'], dur: 'q', hand: 'RH', rhFinger: 3 },
      { notes: ['C5'], dur: 'h', hand: 'RH', rhFinger: 5 },
      { notes: ['G3', 'B4'], dur: 'h', hand: 'BOTH', lhFinger: 2, rhFinger: 4 }
    ],
    recommendedSongId: 'vpop-pho-dem'
  },
  {
    title: 'Biểu diễn 2 tay: Điệp khúc cao trào (Octave + Hợp âm)',
    method: 'Chorus Dynamics',
    clefMode: 'grand',
    bpm: 82,
    theory: 'Ở điệp khúc, tay trái nhấn nốt trầm chắc hơn, tay phải vừa giữ giai điệu ở ngón 5 vừa lót nốt hòa âm ở ngón 1–2.',
    tip: 'Ngón út (5) tay phải đánh rõ hơn để giai điệu nổi bật lên trên nền đệm.',
    postureNote: 'Dồn nhẹ trọng lượng cánh tay xuống phím thay vì gồng ngón tay.',
    items: [
      { notes: ['A3', 'C5', 'E5'], dur: 'h', hand: 'BOTH', lhFinger: 1, rhFinger: 5, label: 'Am' },
      { notes: ['F3', 'A4', 'C5'], dur: 'h', hand: 'BOTH', lhFinger: 3, rhFinger: 5, label: 'F' },
      { notes: ['C3', 'G4', 'C5'], dur: 'h', hand: 'BOTH', lhFinger: 5, rhFinger: 5, label: 'C' },
      { notes: ['G3', 'G4', 'B4'], dur: 'h', hand: 'BOTH', lhFinger: 2, rhFinger: 4, label: 'G' }
    ],
    recommendedSongId: 'river-flows-intro'
  }
];

function build90DayCurriculum(): DailyLesson[] {
  const days: DailyLesson[] = [];

  for (let d = 1; d <= 90; d++) {
    const stage: 1 | 2 | 3 = d <= 30 ? 1 : d <= 60 ? 2 : 3;
    const week = Math.ceil(d / 7);
    const localIdx = stage === 1 ? d - 1 : stage === 2 ? d - 31 : d - 61;
    const pool = stage === 1 ? STAGE1_SEEDS : stage === 2 ? STAGE2_SEEDS : STAGE3_SEEDS;
    const seed = pool[localIdx % pool.length];
    const cycle = Math.floor(localIdx / pool.length);

    const suffix = cycle === 0 ? '' : cycle === 1 ? ' (Luyện tốc độ)' : ' (Nâng cao phản xạ)';
    const bpmBump = cycle * 6;

    days.push({
      day: d,
      stage,
      week,
      title: `${seed.title}${suffix}`,
      method: seed.method,
      clefMode: seed.clefMode,
      bpm: seed.bpm + bpmBump,
      theory: seed.theory,
      tip: seed.tip,
      postureNote: seed.postureNote,
      items: seed.items,
      recommendedSongId: seed.recommendedSongId
    });
  }

  return days;
}

export const CURRICULUM_90_DAYS: DailyLesson[] = build90DayCurriculum();
