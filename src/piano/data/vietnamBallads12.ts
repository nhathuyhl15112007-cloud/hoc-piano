import type { SongLesson } from '../types';

const ALBUM25_URL = 'https://www.youtube.com/watch?v=smNc1DO_Fho';

function make3SessionSections(totalSteps: number) {
  const mid = Math.floor(totalSteps / 2);
  return [
    { id: 's1', name: 'Buổi 1: Tay phải & Giai điệu (Câu 1)', startIdx: 0, endIdx: mid - 1 },
    { id: 's2', name: 'Buổi 2: Tay trái rải & Pedal (Điệp khúc)', startIdx: mid, endIdx: totalSteps - 1 },
    { id: 's3', name: 'Buổi 3: Ghép 2 tay hoàn chỉnh (Toàn bài)', startIdx: 0, endIdx: totalSteps - 1 }
  ];
}

export const VIETNAM_BALLADS_12: SongLesson[] = [
  // NHÓM 1: DỄ NHẬP MÔN (BUỔI 1–12)
  {
    id: 'album25-nho-oi',
    title: 'Nhỏ Ơi (Album #25 • 3 Buổi)',
    artist: 'Quang Nhật • Mạnh Piano Album #25',
    category: 'ballad',
    stage: 1,
    levelLabel: 'Album #25 • Nhóm 1 (Dễ)',
    meter: '4/4',
    bpm: 74,
    chordsUsed: ['C', 'Am', 'Dm', 'G', 'Em'],
    summary: '3 buổi thực chiến: Buổi 1 đọc giai điệu tay phải; Buổi 2 rải tay trái C–Am–Dm–G + Pedal; Buổi 3 ghép 2 tay êm ái.',
    youtubeUrl: ALBUM25_URL,
    sections: make3SessionSections(8),
    steps: [
      { beat: 1, rh: ['E4', 'G4'], rhF: 3, lh: ['C3', 'G3'], lhF: 5, chord: 'C', lyric: 'Lần đầu ta', tip: 'Buổi 1: Chọn "Chỉ Tay Phải" để thuộc giai điệu trước' },
      { beat: 3, rh: ['C5', 'A4'], rhF: 5, lh: ['A3', 'E3'], lhF: 5, chord: 'Am', lyric: 'gặp nhỏ' },
      { beat: 1, rh: ['F4', 'A4'], rhF: 3, lh: ['D3', 'A3'], lhF: 5, chord: 'Dm', lyric: 'trong nắng chiều' },
      { beat: 3, rh: ['G4', 'B4'], rhF: 4, lh: ['G3', 'D3'], lhF: 5, chord: 'G', lyric: 'bay bay' },
      { beat: 1, rh: ['E4', 'G4', 'C5'], rhF: 5, lh: ['C3', 'G3'], lhF: 5, chord: 'C', lyric: 'Ngập ngừng ta', tip: 'Buổi 2: Bật Pedal ngân, tập riêng Tay Trái rải 1–5' },
      { beat: 3, rh: ['B4', 'G4'], rhF: 4, lh: ['E3', 'B3'], lhF: 5, chord: 'Em', lyric: 'hỏi nhỏ' },
      { beat: 1, rh: ['A4', 'F4'], rhF: 3, lh: ['D3', 'A3'], lhF: 5, chord: 'Dm', lyric: 'nhỏ bảo nhỏ' },
      { beat: 3, rh: ['G4', 'C5'], rhF: 5, lh: ['G3', 'C3'], lhF: 5, chord: 'C', lyric: 'không tên!' }
    ]
  },
  {
    id: 'album25-chan-tinh',
    title: 'Chân Tình (Album #25 • 3 Buổi)',
    artist: 'Trần Lê Quỳnh • Mạnh Piano Album #25',
    category: 'ballad',
    stage: 1,
    levelLabel: 'Album #25 • Nhóm 1 (Dễ)',
    meter: '4/4',
    bpm: 76,
    chordsUsed: ['C', 'G', 'Am', 'Em', 'F', 'Dm'],
    summary: 'Vòng hòa âm Canon trữ tình kinh điển — cực kỳ dễ ghép 2 tay chỉ sau 3 buổi tập.',
    youtubeUrl: ALBUM25_URL,
    sections: make3SessionSections(8),
    steps: [
      { beat: 1, rh: ['G4', 'C5'], rhF: 5, lh: ['C3', 'G3'], lhF: 5, chord: 'C', lyric: 'Mùa xuân vừa' },
      { beat: 1, rh: ['B4', 'D5'], rhF: 4, lh: ['G3', 'D3'], lhF: 5, chord: 'G', lyric: 'đến hoa về' },
      { beat: 1, rh: ['A4', 'C5'], rhF: 3, lh: ['A3', 'E3'], lhF: 5, chord: 'Am', lyric: 'trên những' },
      { beat: 1, rh: ['G4', 'B4'], rhF: 2, lh: ['E3', 'B3'], lhF: 5, chord: 'Em', lyric: 'bàn tay' },
      { beat: 1, rh: ['A4', 'C5'], rhF: 3, lh: ['F3', 'C3'], lhF: 5, chord: 'F', lyric: 'Và em vừa', tip: 'Điệp khúc mở âm lượng mf ấm áp' },
      { beat: 1, rh: ['G4', 'C5'], rhF: 5, lh: ['C3', 'G3'], lhF: 5, chord: 'C', lyric: 'đến thay màu' },
      { beat: 1, rh: ['F4', 'A4'], rhF: 3, lh: ['D3', 'A3'], lhF: 5, chord: 'Dm', lyric: 'áo mới' },
      { beat: 1, rh: ['G4', 'B4', 'C5'], rhF: 5, lh: ['G3', 'C3'], lhF: 5, chord: 'C', lyric: 'vì anh' }
    ]
  },
  {
    id: 'album25-em-ve-tinh-khoi',
    title: 'Em Về Tinh Khôi (Album #25 • 3 Buổi)',
    artist: 'Quốc Bảo • Mạnh Piano Album #25',
    category: 'ballad',
    stage: 1,
    levelLabel: 'Album #25 • Nhóm 1 (Dễ)',
    meter: '3/4',
    bpm: 84,
    chordsUsed: ['C', 'Em', 'F', 'G', 'Am'],
    summary: 'Giai điệu trong trẻo nhịp 3/4 êm ái — luyện độ nảy cổ tay nhẹ nhàng kiểu Valse hiện đại.',
    youtubeUrl: ALBUM25_URL,
    sections: make3SessionSections(8),
    steps: [
      { beat: 1, rh: ['E4', 'G4'], rhF: 3, lh: ['C3'], lhF: 5, chord: 'C', lyric: 'Bờ vai ơi' },
      { beat: 2, rh: ['C5'], rhF: 5, lh: ['G3'], lhF: 2, chord: 'C', lyric: 'đừng quá' },
      { beat: 1, rh: ['B4', 'G4'], rhF: 4, lh: ['E3'], lhF: 4, chord: 'Em', lyric: 'nghiêng nghiêng' },
      { beat: 1, rh: ['A4', 'C5'], rhF: 3, lh: ['F3'], lhF: 3, chord: 'F', lyric: 'đánh rơi' },
      { beat: 1, rh: ['G4', 'B4'], rhF: 4, lh: ['G3'], lhF: 2, chord: 'G', lyric: 'buổi chiều', tip: 'Nhấn nhẹ phách 1 cho ra chất 3/4' },
      { beat: 1, rh: ['C5', 'E5'], rhF: 5, lh: ['A3'], lhF: 1, chord: 'Am', lyric: 'thơm ngát' },
      { beat: 1, rh: ['A4', 'F4'], rhF: 2, lh: ['F3'], lhF: 3, chord: 'F', lyric: 'em về' },
      { beat: 1, rh: ['C4', 'E4', 'G4'], rhF: 1, lh: ['C3'], lhF: 5, chord: 'C', lyric: 'tinh khôi' }
    ]
  },
  {
    id: 'album25-toi-dua-em-sang-song',
    title: 'Tôi Đưa Em Sang Sông (Album #25 • 3 Buổi)',
    artist: 'Y Vũ • Mạnh Piano Album #25',
    category: 'ballad',
    stage: 1,
    levelLabel: 'Album #25 • Nhóm 1 (Dễ)',
    meter: '4/4',
    bpm: 70,
    chordsUsed: ['Am', 'Dm', 'E7', 'C', 'F'],
    summary: 'Bản tình ca bất hủ giọng La thứ (Am) — tập hợp âm dẫn E7 có phím đen Sol♯ (G#4).',
    youtubeUrl: ALBUM25_URL,
    sections: make3SessionSections(8),
    steps: [
      { beat: 1, rh: ['E4', 'A4'], rhF: 3, lh: ['A3', 'E3'], lhF: 5, chord: 'Am', lyric: 'Tôi đưa em' },
      { beat: 3, rh: ['C5', 'B4'], rhF: 5, lh: ['A3'], lhF: 1, chord: 'Am', lyric: 'sang sông' },
      { beat: 1, rh: ['A4', 'F4'], rhF: 3, lh: ['D3', 'A3'], lhF: 5, chord: 'Dm', lyric: 'chiều xưa mưa' },
      { beat: 3, rh: ['G#4', 'B4'], rhF: 4, lh: ['E3', 'B3'], lhF: 5, chord: 'E7', lyric: 'rơi âm thầm', tip: 'Chú ý phím đen Sol♯ (G#4) của E7' },
      { beat: 1, rh: ['C5', 'E5'], rhF: 5, lh: ['C3', 'G3'], lhF: 5, chord: 'C', lyric: 'Để thấm ướt' },
      { beat: 3, rh: ['A4', 'C5'], rhF: 3, lh: ['F3', 'C3'], lhF: 5, chord: 'F', lyric: 'chiếc áo xanh' },
      { beat: 1, rh: ['B4', 'G#4'], rhF: 4, lh: ['E3', 'B3'], lhF: 5, chord: 'E7', lyric: 'và ướt mái' },
      { beat: 3, rh: ['A4', 'C5'], rhF: 3, lh: ['A3'], lhF: 5, chord: 'Am', lyric: 'tóc em' }
    ]
  },

  // NHÓM 2: TRUNG CẤP (BUỔI 13–24)
  {
    id: 'album25-uoc-gi',
    title: 'Ước Gì (Album #25 • 3 Buổi)',
    artist: 'Võ Thiện Thanh • Mạnh Piano Album #25',
    category: 'vpop',
    stage: 2,
    levelLabel: 'Album #25 • Nhóm 2 (Trung cấp)',
    meter: '4/4',
    bpm: 74,
    chordsUsed: ['C', 'G', 'Am', 'Em', 'F', 'Dm'],
    summary: 'Luyện rải tay trái 1–5–8 kết hợp điệp khúc cao trào đầy cảm xúc.',
    youtubeUrl: ALBUM25_URL,
    sections: make3SessionSections(8),
    steps: [
      { beat: 1, rh: ['G4', 'E4'], rhF: 3, lh: ['C3', 'G3'], lhF: 5, chord: 'C', lyric: 'Em đã sống' },
      { beat: 1, rh: ['B4', 'D5'], rhF: 5, lh: ['G3', 'D3'], lhF: 5, chord: 'G', lyric: 'những đêm' },
      { beat: 1, rh: ['C5', 'A4'], rhF: 4, lh: ['A3', 'E3'], lhF: 5, chord: 'Am', lyric: 'mùa đông' },
      { beat: 1, rh: ['B4', 'G4'], rhF: 3, lh: ['E3', 'B3'], lhF: 5, chord: 'Em', lyric: 'lạnh giá' },
      { beat: 1, rh: ['C5', 'A4', 'F4'], rhF: 5, lh: ['F3', 'C3'], lhF: 5, chord: 'F', lyric: 'Ước gì anh', tip: 'Nhấn rõ giai điệu ở ngón 5 tay phải' },
      { beat: 1, rh: ['E5', 'C5'], rhF: 5, lh: ['C3', 'G3'], lhF: 5, chord: 'C', lyric: 'ở đây giờ này' },
      { beat: 1, rh: ['D5', 'A4'], rhF: 4, lh: ['D3', 'A3'], lhF: 5, chord: 'Dm', lyric: 'ước gì anh' },
      { beat: 1, rh: ['G4', 'C5'], rhF: 5, lh: ['G3', 'C3'], lhF: 5, chord: 'C', lyric: 'cùng em chuyện trò' }
    ]
  },
  {
    id: 'album25-dau-co-loi-lam',
    title: 'Dẫu Có Lỗi Lầm (Album #25 • 3 Buổi)',
    artist: 'Hồ Hoài Anh • Mạnh Piano Album #25',
    category: 'vpop',
    stage: 2,
    levelLabel: 'Album #25 • Nhóm 2 (Trung cấp)',
    meter: '4/4',
    bpm: 72,
    chordsUsed: ['C', 'Em', 'Am', 'F', 'Dm', 'G'],
    summary: 'Bản Ballad mở đầu Album #25 — luyện sự kết hợp tinh tế giữa nốt ngân tay phải và rải trầm tay trái.',
    youtubeUrl: ALBUM25_URL,
    sections: make3SessionSections(8),
    steps: [
      { beat: 1, rh: ['E4', 'G4', 'C5'], rhF: 5, lh: ['C3', 'G3'], lhF: 5, chord: 'C', lyric: 'Em nói đi' },
      { beat: 1, rh: ['B4', 'G4'], rhF: 4, lh: ['E3', 'B3'], lhF: 5, chord: 'Em', lyric: 'em muốn gì' },
      { beat: 1, rh: ['A4', 'C5'], rhF: 3, lh: ['A3', 'E3'], lhF: 5, chord: 'Am', lyric: 'đừng lặng im' },
      { beat: 1, rh: ['A4', 'F4'], rhF: 2, lh: ['F3', 'C3'], lhF: 5, chord: 'F', lyric: 'như thế' },
      { beat: 1, rh: ['C5', 'E5'], rhF: 5, lh: ['C3', 'G3'], lhF: 5, chord: 'C', lyric: 'Dẫu có lỗi lầm' },
      { beat: 1, rh: ['D5', 'A4'], rhF: 4, lh: ['D3', 'A3'], lhF: 5, chord: 'Dm', lyric: 'anh vẫn mong' },
      { beat: 1, rh: ['B4', 'D5'], rhF: 4, lh: ['G3', 'D3'], lhF: 5, chord: 'G', lyric: 'ngày em' },
      { beat: 1, rh: ['C5', 'E5'], rhF: 5, lh: ['C3'], lhF: 5, chord: 'C', lyric: 'quay về' }
    ]
  },
  {
    id: 'album25-ngay-mai-nguoi-ta-lay-chong',
    title: 'Ngày Mai Người Ta Lấy Chồng (Album #25 • 3 Buổi)',
    artist: 'Đông Thiên Đức • Mạnh Piano Album #25',
    category: 'vpop',
    stage: 2,
    levelLabel: 'Album #25 • Nhóm 2 (Trung cấp)',
    meter: '4/4',
    bpm: 74,
    chordsUsed: ['Am', 'F', 'C', 'G', 'Dm', 'E7'],
    summary: 'Bản Hit Ballad hiện đại trên vòng 6–4–1–5 (Am–F–C–G) cực kỳ ăn khớp với tiếng Grand Piano.',
    youtubeUrl: ALBUM25_URL,
    sections: make3SessionSections(8),
    steps: [
      { beat: 1, rh: ['A4', 'C5'], rhF: 3, lh: ['A3', 'E3'], lhF: 5, chord: 'Am', lyric: 'Ngày mai em' },
      { beat: 1, rh: ['A4', 'F4'], rhF: 2, lh: ['F3', 'C3'], lhF: 5, chord: 'F', lyric: 'đi lấy chồng' },
      { beat: 1, rh: ['G4', 'C5'], rhF: 5, lh: ['C3', 'G3'], lhF: 5, chord: 'C', lyric: 'anh vẫn đứng' },
      { beat: 1, rh: ['B4', 'G4'], rhF: 4, lh: ['G3', 'D3'], lhF: 5, chord: 'G', lyric: 'đây nhìn theo' },
      { beat: 1, rh: ['C5', 'E5'], rhF: 5, lh: ['A3', 'E3'], lhF: 5, chord: 'Am', lyric: 'Chúc em luôn' },
      { beat: 1, rh: ['D5', 'A4'], rhF: 4, lh: ['D3', 'A3'], lhF: 5, chord: 'Dm', lyric: 'hạnh phúc' },
      { beat: 1, rh: ['B4', 'G#4'], rhF: 3, lh: ['E3', 'B3'], lhF: 5, chord: 'E7', lyric: 'bên người' },
      { beat: 1, rh: ['A4', 'C5', 'E5'], rhF: 5, lh: ['A3'], lhF: 5, chord: 'Am', lyric: 'yêu thương' }
    ]
  },
  {
    id: 'album25-duong-xua',
    title: 'Đường Xưa (Album #25 • 3 Buổi)',
    artist: 'Quốc Dũng • Mạnh Piano Album #25',
    category: 'ballad',
    stage: 2,
    levelLabel: 'Album #25 • Nhóm 2 (Trung cấp)',
    meter: '4/4',
    bpm: 70,
    chordsUsed: ['Am', 'Dm', 'G', 'C', 'F', 'E7'],
    summary: 'Giai điệu hoài niệm sâu lắng — tập kiểm soát sắc thái nhỏ dần (diminuendo) cuối mỗi câu.',
    youtubeUrl: ALBUM25_URL,
    sections: make3SessionSections(8),
    steps: [
      { beat: 1, rh: ['E4', 'A4'], rhF: 3, lh: ['A3', 'E3'], lhF: 5, chord: 'Am', lyric: 'Đường xưa lối' },
      { beat: 1, rh: ['F4', 'A4'], rhF: 3, lh: ['D3', 'A3'], lhF: 5, chord: 'Dm', lyric: 'cũ ta về' },
      { beat: 1, rh: ['G4', 'B4'], rhF: 4, lh: ['G3', 'D3'], lhF: 5, chord: 'G', lyric: 'một chiều' },
      { beat: 1, rh: ['E4', 'G4', 'C5'], rhF: 5, lh: ['C3', 'G3'], lhF: 5, chord: 'C', lyric: 'mưa bay' },
      { beat: 1, rh: ['A4', 'C5'], rhF: 4, lh: ['F3', 'C3'], lhF: 5, chord: 'F', lyric: 'Hàng cây nghiêng' },
      { beat: 1, rh: ['F4', 'A4'], rhF: 3, lh: ['D3', 'A3'], lhF: 5, chord: 'Dm', lyric: 'bóng bên thềm' },
      { beat: 1, rh: ['G#4', 'B4'], rhF: 4, lh: ['E3', 'B3'], lhF: 5, chord: 'E7', lyric: 'nhớ người' },
      { beat: 1, rh: ['A4', 'C5'], rhF: 3, lh: ['A3'], lhF: 5, chord: 'Am', lyric: 'năm xưa' }
    ]
  },

  // NHÓM 3: BIỂU DIỄN CẢM XÚC (BUỔI 25–36)
  {
    id: 'album25-neu-em-duoc-lua-chon',
    title: 'Nếu Em Được Lựa Chọn (Album #25 • 3 Buổi)',
    artist: 'Thái Thịnh • Mạnh Piano Album #25',
    category: 'ballad',
    stage: 3,
    levelLabel: 'Album #25 • Nhóm 3 (Biểu diễn)',
    meter: '4/4',
    bpm: 68,
    chordsUsed: ['C', 'G/B', 'Am', 'F', 'Dm', 'G'],
    summary: 'Luyện kỹ thuật bass đi liền bậc (C → B → A → G) và sắc thái cao trào đầy nội lực.',
    youtubeUrl: ALBUM25_URL,
    sections: make3SessionSections(8),
    steps: [
      { beat: 1, rh: ['G4', 'C5'], rhF: 5, lh: ['C3', 'G3'], lhF: 5, chord: 'C', lyric: 'Nếu em được' },
      { beat: 1, rh: ['G4', 'B4'], rhF: 4, lh: ['B3'], lhF: 2, chord: 'G/B', lyric: 'lựa chọn', tip: 'Bass đi xuống liền bậc C → B → A' },
      { beat: 1, rh: ['A4', 'C5'], rhF: 3, lh: ['A3', 'E3'], lhF: 5, chord: 'Am', lyric: 'một lần nữa' },
      { beat: 1, rh: ['A4', 'C5'], rhF: 4, lh: ['F3', 'C3'], lhF: 5, chord: 'F', lyric: 'trong đời' },
      { beat: 1, rh: ['E5', 'C5'], rhF: 5, lh: ['C3', 'G3'], lhF: 5, chord: 'C', lyric: 'Em vẫn xin' },
      { beat: 1, rh: ['D5', 'A4'], rhF: 4, lh: ['D3', 'A3'], lhF: 5, chord: 'Dm', lyric: 'được yêu anh' },
      { beat: 1, rh: ['B4', 'D5'], rhF: 4, lh: ['G3', 'D3'], lhF: 5, chord: 'G', lyric: 'như ngày' },
      { beat: 1, rh: ['C5', 'E5'], rhF: 5, lh: ['C3'], lhF: 5, chord: 'C', lyric: 'đầu tiên' }
    ]
  },
  {
    id: 'album25-so-yeu',
    title: 'Sợ Yêu (Album #25 • 3 Buổi)',
    artist: 'Mạnh Piano Album #25',
    category: 'ballad',
    stage: 3,
    levelLabel: 'Album #25 • Nhóm 3 (Biểu diễn)',
    meter: '4/4',
    bpm: 70,
    chordsUsed: ['Am', 'Em', 'F', 'C', 'Dm', 'G'],
    summary: 'Luyện phong cách chơi Rubato tự do, thả lỏng cổ tay và nối Pedal sạch sẽ.',
    youtubeUrl: ALBUM25_URL,
    sections: make3SessionSections(8),
    steps: [
      { beat: 1, rh: ['C5', 'A4'], rhF: 4, lh: ['A3', 'E3'], lhF: 5, chord: 'Am', lyric: 'Có những nỗi' },
      { beat: 1, rh: ['B4', 'G4'], rhF: 3, lh: ['E3', 'B3'], lhF: 5, chord: 'Em', lyric: 'buồn lặng thầm' },
      { beat: 1, rh: ['A4', 'F4'], rhF: 2, lh: ['F3', 'C3'], lhF: 5, chord: 'F', lyric: 'khiến trái tim' },
      { beat: 1, rh: ['G4', 'C5'], rhF: 5, lh: ['C3', 'G3'], lhF: 5, chord: 'C', lyric: 'ngại ngùng' },
      { beat: 1, rh: ['D5', 'A4'], rhF: 4, lh: ['D3', 'A3'], lhF: 5, chord: 'Dm', lyric: 'Sợ yêu thêm' },
      { beat: 1, rh: ['B4', 'G4'], rhF: 3, lh: ['G3', 'D3'], lhF: 5, chord: 'G', lyric: 'một lần nữa' },
      { beat: 1, rh: ['C5', 'E5'], rhF: 5, lh: ['F3', 'C3'], lhF: 5, chord: 'F', lyric: 'lại vỡ tan' },
      { beat: 1, rh: ['A4', 'C5'], rhF: 3, lh: ['A3'], lhF: 5, chord: 'Am', lyric: 'trong đêm' }
    ]
  },
  {
    id: 'album25-le-da',
    title: 'Lệ Đá (Album #25 • 3 Buổi)',
    artist: 'Trần Trịnh • Mạnh Piano Album #25',
    category: 'ballad',
    stage: 3,
    levelLabel: 'Album #25 • Nhóm 3 (Biểu diễn)',
    meter: '4/4',
    bpm: 66,
    chordsUsed: ['Am', 'Dm', 'E7', 'F', 'C'],
    summary: 'Tình khúc kinh điển đòi hỏi chiều sâu cảm xúc, tiếng Bass trầm ấm và giai điệu ngân dài.',
    youtubeUrl: ALBUM25_URL,
    sections: make3SessionSections(8),
    steps: [
      { beat: 1, rh: ['A4', 'C5'], rhF: 3, lh: ['A3', 'E3'], lhF: 5, chord: 'Am', lyric: 'Hỏi đá xanh' },
      { beat: 1, rh: ['D5', 'A4'], rhF: 4, lh: ['D3', 'A3'], lhF: 5, chord: 'Dm', lyric: 'rêu bao nhiêu' },
      { beat: 1, rh: ['B4', 'G#4'], rhF: 3, lh: ['E3', 'B3'], lhF: 5, chord: 'E7', lyric: 'tuổi đời' },
      { beat: 1, rh: ['A4', 'E4'], rhF: 2, lh: ['A3'], lhF: 5, chord: 'Am', lyric: 'hỏi gió phiêu du' },
      { beat: 1, rh: ['C5', 'E5'], rhF: 5, lh: ['C3', 'G3'], lhF: 5, chord: 'C', lyric: 'qua bao đỉnh trời' },
      { beat: 1, rh: ['A4', 'F4'], rhF: 3, lh: ['F3', 'C3'], lhF: 5, chord: 'F', lyric: 'giọt lệ nào' },
      { beat: 1, rh: ['B4', 'G#4'], rhF: 4, lh: ['E3', 'B3'], lhF: 5, chord: 'E7', lyric: 'rơi trên' },
      { beat: 1, rh: ['A4', 'C5'], rhF: 3, lh: ['A3'], lhF: 5, chord: 'Am', lyric: 'đá xanh' }
    ]
  },
  {
    id: 'album25-da-khuc',
    title: 'Dạ Khúc (Album #25 • 3 Buổi)',
    artist: 'Quốc Bảo • Mạnh Piano Album #25',
    category: 'ballad',
    stage: 3,
    levelLabel: 'Album #25 • Nhóm 3 (Biểu diễn)',
    meter: '4/4',
    bpm: 68,
    chordsUsed: ['C', 'Cmaj7', 'Am', 'Fmaj7', 'Dm', 'G'],
    summary: 'Bản dạ khúc sang trọng kết hợp hợp âm màu Cmaj7 & Fmaj7 — hoàn hảo để kết thúc Album #25.',
    youtubeUrl: ALBUM25_URL,
    sections: make3SessionSections(8),
    steps: [
      { beat: 1, rh: ['E4', 'G4', 'B4'], rhF: 4, lh: ['C3', 'G3'], lhF: 5, chord: 'Cmaj7', lyric: 'Cần lắm những' },
      { beat: 1, rh: ['C5', 'A4'], rhF: 5, lh: ['A3', 'E3'], lhF: 5, chord: 'Am', lyric: 'ánh mắt dịu êm' },
      { beat: 1, rh: ['A4', 'C5', 'E5'], rhF: 5, lh: ['F3', 'C3'], lhF: 5, chord: 'Fmaj7', lyric: 'giữa đêm sâu' },
      { beat: 1, rh: ['B4', 'D5'], rhF: 4, lh: ['G3', 'D3'], lhF: 5, chord: 'G', lyric: 'lắng nghe' },
      { beat: 1, rh: ['G4', 'C5'], rhF: 5, lh: ['C3', 'G3'], lhF: 5, chord: 'C', lyric: 'Khúc nhạc đêm' },
      { beat: 1, rh: ['F4', 'A4'], rhF: 3, lh: ['D3', 'A3'], lhF: 5, chord: 'Dm', lyric: 'ru giấc ngủ' },
      { beat: 1, rh: ['G4', 'B4'], rhF: 4, lh: ['G3', 'D3'], lhF: 5, chord: 'G', lyric: 'bình yên' },
      { beat: 1, rh: ['E4', 'G4', 'B4', 'C5'], rhF: 5, lh: ['C3'], lhF: 5, chord: 'Cmaj7', lyric: 'mãi về sau' }
    ]
  }
];
