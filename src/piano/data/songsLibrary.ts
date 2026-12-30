import type { SongLesson } from '../types';
import { VIETNAM_BALLADS_12 } from './vietnamBallads12';

const BASE_SONGS: SongLesson[] = [
  // ==================== BÀI MỚI: HOA CỎ MÙA XUÂN (A MAJOR • POP BAND) ====================
  {
    id: 'vpop-hoa-co-mua-xuan',
    title: 'Hoa Cỏ Mùa Xuân — Bảo Chấn (Pop • Giọng A Major 3♯)',
    artist: 'Bảo Chấn • Bản Pop Band (E.Piano + String + Bell)',
    category: 'vpop',
    stage: 3,
    levelLabel: 'Cấp 3 • Pop Band Giọng A Major (3 dấu ♯)',
    meter: '4/4',
    bpm: 104,
    chordsUsed: ['A', 'Dmaj7', 'C#m', 'E', 'F#m', 'Bm', 'Amaj7', 'D'],
    summary: 'Bản Pop tươi sáng giọng La trưởng (3 dấu thăng F♯, C♯, G♯): có Intro rải E.Piano, câu dằn đặc trưng A–C♯m–Bm–A, câu lót Bell và điệp khúc F♯m–E–D–C♯m.',
    youtubeUrl: 'https://www.youtube.com/results?search_query=hoa+co+mua+xuan+piano+cover+tutorial',
    sheetImages: ['./sheets/hoa-co-mua-xuan.jpg'],
    sections: [
      { id: 'all', name: 'Toàn bài (16 bước)', startIdx: 0, endIdx: 15 },
      { id: 'intro', name: 'Intro: E.Piano & String (A–Dmaj7–C♯m–E)', startIdx: 0, endIdx: 3 },
      { id: 'secA', name: 'Đoạn A: Phiên khúc & Câu dằn A–C♯m–Bm–A', startIdx: 4, endIdx: 8 },
      { id: 'bell', name: 'Đoạn A2: Câu Bell dẫn sang Điệp khúc', startIdx: 9, endIdx: 11 },
      { id: 'secB', name: 'Đoạn B: Điệp khúc F♯m–E–D–C♯m', startIdx: 12, endIdx: 15 }
    ],
    steps: [
      // INTRO (E.Piano + String)
      { beat: 1, rh: ['A4', 'C#5', 'E5'], rhF: 5, lh: ['A3', 'E3'], lhF: 5, chord: 'A', lyric: 'Intro E.Piano (A)', tip: 'Giọng A Major có 3 phím đen: Fa♯, Đô♯, Sol♯' },
      { beat: 1, rh: ['F#4', 'A4', 'C#5'], rhF: 4, lh: ['D3', 'A3'], lhF: 5, chord: 'Dmaj7', lyric: 'String (Dmaj7)', tip: 'Dmaj7 = Rê – Fa♯ – La – Đô♯ rất sáng và bay' },
      { beat: 1, rh: ['G#4', 'C#5', 'E5'], rhF: 5, lh: ['C#3', 'G#3'], lhF: 5, chord: 'C#m', lyric: 'C♯m → Dmaj7' },
      { beat: 1, rh: ['G#4', 'B4', 'E5'], rhF: 5, lh: ['E3', 'B3'], lhF: 5, chord: 'E', lyric: 'Dằn E (Nghỉ)', tip: 'Chập dứt khoát phách 1 rồi ngắt sạch trước khi vào Đoạn A' },
      // ĐOẠN A (Phiên khúc)
      { beat: 1, rh: ['A4', 'C#5', 'E5'], rhF: 5, lh: ['A3'], lhF: 5, chord: 'A', lyric: 'Này là cỏ non' },
      { beat: 1, rh: ['A4', 'C#5', 'F#5'], rhF: 5, lh: ['F#3'], lhF: 4, chord: 'F#m', lyric: 'mềm mại (F♯m)' },
      { beat: 1, rh: ['F#4', 'A4', 'D5'], rhF: 4, lh: ['D3'], lhF: 5, chord: 'D', lyric: 'Này là mùa xuân (D)' },
      { beat: 1, rh: ['C#5', 'B4', 'A4'], rhF: 3, lh: ['C#3', 'B3', 'A3'], lhF: 3, chord: 'C#m', lyric: 'Dằn A–C♯m–Bm–A', tip: 'Đánh dằn có dấu nhấn (>) đều tay đi xuống!' },
      { beat: 1, rh: ['G#4', 'C#5', 'E5'], rhF: 5, lh: ['A3', 'E3'], lhF: 5, chord: 'Amaj7', lyric: 'Amaj7 → E → D' },
      // CÂU BELL DẪN
      { beat: 1, rh: ['E5', 'C#5', 'A4'], rhF: 5, lh: ['A3'], lhF: 5, chord: 'A', lyric: 'Bell (A)', tip: 'Tiếng Bell nảy nhẹ, rõ ràng ở quãng cao' },
      { beat: 1, rh: ['F#5', 'C#5', 'A4'], rhF: 5, lh: ['F#3'], lhF: 4, chord: 'F#m', lyric: 'Bell (F♯m)' },
      { beat: 1, rh: ['D5', 'E5'], rhF: 5, lh: ['D3', 'E3'], lhF: 4, chord: 'E', lyric: 'D → A → E (Dằn)' },
      // ĐOẠN B (Điệp khúc)
      { beat: 1, rh: ['A4', 'C#5', 'F#5'], rhF: 5, lh: ['F#3', 'C#3'], lhF: 5, chord: 'F#m', lyric: 'Điệp khúc F♯m', tip: 'Vòng Điệp khúc kinh điển đi xuống: F♯m → E → D → C♯m' },
      { beat: 1, rh: ['G#4', 'B4', 'E5'], rhF: 5, lh: ['E3', 'B3'], lhF: 5, chord: 'E', lyric: '→ E → D' },
      { beat: 1, rh: ['F#4', 'B4', 'D5'], rhF: 4, lh: ['B3', 'E3'], lhF: 4, chord: 'Bm', lyric: 'F♯m → Bm → E' },
      { beat: 1, rh: ['A4', 'C#5', 'E5'], rhF: 5, lh: ['D3', 'A3'], lhF: 5, chord: 'A', lyric: 'E → D → A (Kết)', tip: 'Dằn đảo phách cuối ô nhịp rồi về A trưởng rạng rỡ!' }
    ]
  },
  // ==================== 16 BÀI NHẠC VIỆT, C-POP & ĐỆM HÁT HIỆN ĐẠI ====================
  {
    id: 'cpop-phien-la-tinh-lang',
    title: 'Phiến Lá Tĩnh Lặng (Phi Điểu Và Ve Sầu — Bản Cover Thầy Thiên)',
    artist: 'Nhậm Nhiên (飞鸟和蝉) • Soạn Piano Cover: Thầy Thiên Piano',
    category: 'ballad',
    stage: 3,
    levelLabel: 'Cấp 3 • Giọng G Major / Em (1 dấu ♯)',
    meter: '4/4',
    bpm: 80,
    chordsUsed: ['G', 'B', 'Em7', 'Bm7', 'C', 'D/F#', 'Am7', 'D'],
    summary: 'Bản Piano Cover chuẩn giọng Sol trưởng / Mi thứ (1 dấu thăng F♯, ♩=80, sắc thái mf/mp) kết hợp giai điệu tay phải mềm mại với tay trái rải quãng 1–5–7–10 cực thấm.',
    youtubeUrl: 'https://www.facebook.com/reel/1024697800254274',
    sections: [
      { id: 'all', name: 'Toàn bài (16 bước • 4 đoạn)', startIdx: 0, endIdx: 15 },
      { id: 'sys1', name: 'Đoạn 1: Mở đầu B7 → Em7 (Ô 1–4)', startIdx: 0, endIdx: 3 },
      { id: 'sys2', name: 'Đoạn 2: Câu nối Bm7 → C → D/F# (Ô 5–8)', startIdx: 4, endIdx: 7 },
      { id: 'sys3', name: 'Đoạn 3: Cao trào D → B → Em7 → Bm7 (Ô 9–12)', startIdx: 8, endIdx: 11 },
      { id: 'sys4', name: 'Đoạn 4: Lắng đọng C → Bm7 → Em7 → Am7 → D (Ô 13–16)', startIdx: 12, endIdx: 15 }
    ],
    steps: [
      // HỆ THỐNG 1 (Ô 1–4): B7 -> Em7
      { beat: 1, rh: ['C5', 'B4'], rhF: 4, lh: ['B3', 'F#3'], lhF: 5, chord: 'B', lyric: 'Đô Si (B)', tip: 'Tay trái rải: Si – Fa♯ – La – Fa♯ – Rê♯ (chú ý phím đen Fa♯ & Rê♯)' },
      { beat: 3, rh: ['F#4', 'B4'], rhF: 2, lh: ['A3', 'D#3'], lhF: 2, chord: 'B', lyric: 'Fa♯ Si' },
      { beat: 1, rh: ['F#4', 'G4'], rhF: 2, lh: ['E3', 'B3'], lhF: 5, chord: 'Em7', lyric: 'Fa♯ Sol (Em7)', tip: 'Tay trái rải Em7: Mi – Si – Rê – Si – Sol' },
      { beat: 3, rh: ['B4', 'A4', 'G4'], rhF: 4, lh: ['D3', 'G3'], lhF: 2, chord: 'Em7', lyric: 'Si La Sol' },
      // HỆ THỐNG 2 (Ô 5–8): Bm7 -> C -> D/F# -> Bm7 -> Em7
      { beat: 1, rh: ['D5', 'E5'], rhF: 4, lh: ['C3', 'G3'], lhF: 5, chord: 'C', lyric: 'Rê Mi (C)', tip: 'Tay trái rải C → D/F♯: Đô – Sol – Rê – Đô – La – Fa♯' },
      { beat: 3, rh: ['E5', 'D5'], rhF: 5, lh: ['D3', 'C3'], lhF: 3, chord: 'D/F#', lyric: 'Mi Rê' },
      { beat: 1, rh: ['D5', 'F#4'], rhF: 3, lh: ['A3', 'F#3'], lhF: 4, chord: 'Bm7', lyric: 'Rê Fa♯ (Bm7)' },
      { beat: 3, rh: ['F#4', 'G4'], rhF: 2, lh: ['E3', 'B3'], lhF: 5, chord: 'Em7', lyric: 'Fa♯ Sol (Em7)' },
      // HỆ THỐNG 3 (Ô 9–12): D -> B -> Em7 -> Bm7 -> G
      { beat: 1, rh: ['A4', 'G4'], rhF: 3, lh: ['B3', 'F#3'], lhF: 5, chord: 'Bm7', lyric: 'La Sol (Bm7)', tip: 'Tay trái rải: Si – Fa♯ – La – Fa♯ – Rê (sắc thái mf rõ giai điệu)' },
      { beat: 3, rh: ['G4', 'B4'], rhF: 4, lh: ['A3', 'D3'], lhF: 2, chord: 'D', lyric: 'Sol Si' },
      { beat: 1, rh: ['A4', 'G4'], rhF: 3, lh: ['E3', 'B3'], lhF: 5, chord: 'Em7', lyric: 'La Sol (Em7)' },
      { beat: 3, rh: ['B4', 'D5'], rhF: 5, lh: ['G3', 'D3'], lhF: 5, chord: 'G', lyric: 'Si Rê (G)' },
      // HỆ THỐNG 4 (Ô 13–16): C -> D/C -> Bm7 -> Em7 -> Am7 -> D
      { beat: 1, rh: ['C5', 'E5'], rhF: 5, lh: ['C3', 'G3'], lhF: 5, chord: 'C', lyric: 'C → D/C', tip: 'Giữ sắc thái nhẹ dần (mp), bật Pedal ngân mượt' },
      { beat: 1, rh: ['B4', 'D5'], rhF: 4, lh: ['B3', 'F#3'], lhF: 5, chord: 'Bm7', lyric: 'Bm7 → Em7' },
      { beat: 1, rh: ['A4', 'C5'], rhF: 3, lh: ['A3', 'E3'], lhF: 5, chord: 'Am7', lyric: 'Am7' },
      { beat: 1, rh: ['D5'], rhF: 4, lh: ['D3', 'A3', 'F#3'], lhF: 5, chord: 'D', lyric: 'Rê (D kết câu)', tip: 'Tay trái rải D: Rê – La – Rê – Mi – Fa♯ mở nhẹ nhàng' }
    ]
  },
  {
    id: 'vpop-nang-som',
    title: 'Nắng Sớm Bên Thềm (Ballad 4 Hợp Âm)',
    artist: 'V-Pop Ballad • Vòng C–G–Am–F',
    category: 'vpop',
    stage: 1,
    levelLabel: 'Cấp 1 • Nhập môn Đệm hát',
    meter: '4/4',
    bpm: 76,
    chordsUsed: ['C', 'G', 'Am', 'F'],
    summary: 'Mẫu Ballad Việt kinh điển dùng 4 hợp âm vàng C–G–Am–F. Tay trái giữ nốt Bass trầm, tay phải dẫn giai điệu êm ái.',
    youtubeUrl: 'https://www.youtube.com/results?search_query=huong+dan+piano+dem+hat+ballad+C+G+Am+F',
    sections: [
      { id: 'all', name: 'Toàn bài (12 bước)', startIdx: 0, endIdx: 11 },
      { id: 'verse', name: 'Verse (C–G)', startIdx: 0, endIdx: 5 },
      { id: 'chorus', name: 'Chorus (Am–F–C)', startIdx: 6, endIdx: 11 }
    ],
    steps: [
      { beat: 1, rh: ['E4', 'G4'], rhF: 3, lh: ['C3'], lhF: 5, chord: 'C', lyric: 'Nắng sớm', tip: 'Bật Pedal ngân cho tiếng mượt' },
      { beat: 2, rh: ['C5'], rhF: 5, lh: ['G3'], lhF: 1, chord: 'C', lyric: 'rơi' },
      { beat: 3, rh: ['G4'], rhF: 2, lh: [], chord: 'C', lyric: 'bên thềm' },
      { beat: 1, rh: ['D4', 'G4'], rhF: 2, lh: ['G3'], lhF: 2, chord: 'G', lyric: 'nhẹ nhàng' },
      { beat: 2, rh: ['B4'], rhF: 4, lh: ['D3'], lhF: 5, chord: 'G', lyric: 'lướt' },
      { beat: 3, rh: ['A4'], rhF: 3, lh: [], chord: 'G', lyric: 'phím đàn' },
      { beat: 1, rh: ['C5', 'E5'], rhF: 3, lh: ['A3'], lhF: 1, chord: 'Am', lyric: 'Hát vang', tip: 'Điệp khúc nhấn rõ hơn' },
      { beat: 2, rh: ['A4'], rhF: 1, lh: ['E3'], lhF: 4, chord: 'Am', lyric: 'lên' },
      { beat: 1, rh: ['A4', 'C5'], rhF: 2, lh: ['F3'], lhF: 3, chord: 'F', lyric: 'giai điệu' },
      { beat: 2, rh: ['F4'], rhF: 1, lh: ['C3'], lhF: 5, chord: 'F', lyric: 'riêng mình' },
      { beat: 1, rh: ['G4', 'B4'], rhF: 2, lh: ['G3'], lhF: 2, chord: 'G', lyric: 'bình yên' },
      { beat: 3, rh: ['C4', 'E4', 'G4'], rhF: 1, lh: ['C3'], lhF: 5, chord: 'C', lyric: 'nhé!' }
    ]
  },
  {
    id: 'vpop-mua-thu',
    title: 'Mùa Thu Qua Phố (Vòng C–Am–F–G)',
    artist: 'V-Pop Acoustic • Đệm chập & Rải',
    category: 'ballad',
    stage: 1,
    levelLabel: 'Cấp 1 • Đệm hát Cơ bản',
    meter: '4/4',
    bpm: 74,
    chordsUsed: ['C', 'Am', 'F', 'G'],
    summary: 'Áp dụng thế đảo hợp âm để chuyển C → Am → F → G gần như không phải di chuyển bàn tay phải.',
    youtubeUrl: 'https://www.youtube.com/results?search_query=huong+dan+piano+vong+hop+am+C+Am+F+G',
    sections: [
      { id: 'all', name: 'Toàn bài', startIdx: 0, endIdx: 7 },
      { id: 'a', name: 'Đoạn A (C–Am)', startIdx: 0, endIdx: 3 },
      { id: 'b', name: 'Đoạn B (F–G–C)', startIdx: 4, endIdx: 7 }
    ],
    steps: [
      { beat: 1, rh: ['C4', 'E4', 'G4'], rhF: 1, lh: ['C3'], lhF: 5, chord: 'C', lyric: 'Lá rơi' },
      { beat: 3, rh: ['E4', 'G4'], rhF: 3, lh: ['G3'], lhF: 1, chord: 'C', lyric: 'nhẹ trên phố' },
      { beat: 1, rh: ['C4', 'E4', 'A4'], rhF: 1, lh: ['A3'], lhF: 1, chord: 'Am', lyric: 'chiều thu', tip: 'Chỉ nhích ngón 5 từ Sol lên La!' },
      { beat: 3, rh: ['E4', 'A4'], rhF: 3, lh: ['E3'], lhF: 4, chord: 'Am', lyric: 'êm đềm' },
      { beat: 1, rh: ['C4', 'F4', 'A4'], rhF: 1, lh: ['F3'], lhF: 3, chord: 'F', lyric: 'Gió mang' },
      { beat: 3, rh: ['F4', 'A4'], rhF: 3, lh: ['C3'], lhF: 5, chord: 'F', lyric: 'lời thương' },
      { beat: 1, rh: ['D4', 'G4', 'B4'], rhF: 1, lh: ['G3'], lhF: 2, chord: 'G', lyric: 'về đây' },
      { beat: 3, rh: ['C4', 'E4', 'G4'], rhF: 1, lh: ['C3'], lhF: 5, chord: 'C', lyric: 'bên em' }
    ]
  },
  {
    id: 'birthday-valse',
    title: 'Chúc Mừng Sinh Nhật (Valse 3/4 • 2 Tay)',
    artist: 'Điệu Valse 3/4 Quốc dân',
    category: 'ballad',
    stage: 1,
    levelLabel: 'Cấp 1 • Điệu Valse 3/4',
    meter: '3/4',
    bpm: 92,
    chordsUsed: ['C', 'G', 'F'],
    summary: 'Học cách ghép giai điệu quen thuộc với tay trái đánh nhịp Valse 3/4 (Bùm – Chát – Chát).',
    sections: [
      { id: 'all', name: 'Toàn bài', startIdx: 0, endIdx: 9 },
      { id: 'c1', name: 'Câu 1', startIdx: 0, endIdx: 4 },
      { id: 'c2', name: 'Câu 2', startIdx: 5, endIdx: 9 }
    ],
    steps: [
      { beat: 3, rh: ['G4'], rhF: 1, lh: [], chord: 'C', lyric: 'Chúc' },
      { beat: 1, rh: ['A4'], rhF: 2, lh: ['C3'], lhF: 5, chord: 'C', lyric: 'mừng' },
      { beat: 2, rh: ['G4'], rhF: 1, lh: ['E3', 'G3'], lhF: 3, chord: 'C', lyric: 'sinh' },
      { beat: 3, rh: ['C5'], rhF: 4, lh: ['E3', 'G3'], lhF: 3, chord: 'C', lyric: 'nhật' },
      { beat: 1, rh: ['B4'], rhF: 3, lh: ['G3'], lhF: 2, chord: 'G', lyric: 'của em' },
      { beat: 1, rh: ['G4'], rhF: 1, lh: ['G3'], lhF: 2, chord: 'G', lyric: 'Chúc mừng' },
      { beat: 2, rh: ['D5'], rhF: 5, lh: ['B3'], lhF: 1, chord: 'G', lyric: 'sinh nhật' },
      { beat: 3, rh: ['C5'], rhF: 4, lh: ['F3'], lhF: 3, chord: 'F', lyric: 'yêu thương' },
      { beat: 2, rh: ['A4'], rhF: 2, lh: ['G3'], lhF: 2, chord: 'G', lyric: 'của' },
      { beat: 1, rh: ['C5'], rhF: 4, lh: ['C3'], lhF: 5, chord: 'C', lyric: 'em!' }
    ]
  },
  {
    id: 'vpop-chieu-mua',
    title: 'Chiều Mưa Lo-fi (Cmaj7 – Fmaj7 – Dm7 – G)',
    artist: 'V-Indie / Lo-fi Ballad',
    category: 'vpop',
    stage: 2,
    levelLabel: 'Cấp 2 • Hợp âm màu 7',
    meter: '4/4',
    bpm: 72,
    chordsUsed: ['Cmaj7', 'Fmaj7', 'Dm', 'G'],
    summary: 'Học màu hợp âm trưởng 7 (maj7) cực kỳ phổ biến trong các bản Indie/Lo-fi Việt Nam hiện đại.',
    sections: [{ id: 'all', name: 'Toàn bài', startIdx: 0, endIdx: 7 }],
    steps: [
      { beat: 1, rh: ['E4', 'G4', 'B4'], rhF: 1, lh: ['C3'], lhF: 5, chord: 'Cmaj7', lyric: 'Mưa rơi' },
      { beat: 3, rh: ['B4'], rhF: 5, lh: ['G3'], lhF: 1, chord: 'Cmaj7', lyric: 'qua ô cửa' },
      { beat: 1, rh: ['A4', 'C5', 'E5'], rhF: 1, lh: ['F3'], lhF: 3, chord: 'Fmaj7', lyric: 'nghe lòng' },
      { beat: 3, rh: ['E5'], rhF: 5, lh: ['C3'], lhF: 5, chord: 'Fmaj7', lyric: 'nhẹ tênh' },
      { beat: 1, rh: ['F4', 'A4', 'C5'], rhF: 1, lh: ['D3'], lhF: 4, chord: 'Dm', lyric: 'tách trà' },
      { beat: 3, rh: ['A4'], rhF: 3, lh: ['A3'], lhF: 1, chord: 'Dm', lyric: 'ấm áp' },
      { beat: 1, rh: ['G4', 'B4', 'D5'], rhF: 1, lh: ['G3'], lhF: 2, chord: 'G', lyric: 'chiều nay' },
      { beat: 3, rh: ['E4', 'G4', 'B4'], rhF: 1, lh: ['C3'], lhF: 5, chord: 'Cmaj7', lyric: 'bên nhau' }
    ]
  },
  {
    id: 'vpop-em-cua-ngay-xua',
    title: 'Ký Ức Ngày Xưa (Vòng Canon 6 Hợp Âm)',
    artist: 'V-Pop Ballad • C–G–Am–Em–F–C–Dm–G',
    category: 'vpop',
    stage: 2,
    levelLabel: 'Cấp 2 • Vòng Canon 6 Hợp Âm',
    meter: '4/4',
    bpm: 76,
    chordsUsed: ['C', 'G', 'Am', 'Em', 'F', 'Dm'],
    summary: 'Làm chủ vòng hòa âm 8 ô nhịp kinh điển của hàng trăm bản Hit V-Pop Ballad.',
    sections: [
      { id: 'all', name: 'Toàn bài', startIdx: 0, endIdx: 7 },
      { id: 'p1', name: 'Nửa đầu (C–G–Am–Em)', startIdx: 0, endIdx: 3 },
      { id: 'p2', name: 'Nửa sau (F–C–Dm–G)', startIdx: 4, endIdx: 7 }
    ],
    steps: [
      { beat: 1, rh: ['E4', 'G4', 'C5'], rhF: 1, lh: ['C3'], lhF: 5, chord: 'C', lyric: 'Ngày xưa' },
      { beat: 1, rh: ['D4', 'G4', 'B4'], rhF: 1, lh: ['G3'], lhF: 2, chord: 'G', lyric: 'ta bước' },
      { beat: 1, rh: ['C4', 'E4', 'A4'], rhF: 1, lh: ['A3'], lhF: 1, chord: 'Am', lyric: 'chung đường' },
      { beat: 1, rh: ['E4', 'G4', 'B4'], rhF: 1, lh: ['E3'], lhF: 3, chord: 'Em', lyric: 'dưới mưa' },
      { beat: 1, rh: ['F4', 'A4', 'C5'], rhF: 1, lh: ['F3'], lhF: 3, chord: 'F', lyric: 'Kỷ niệm' },
      { beat: 1, rh: ['E4', 'G4', 'C5'], rhF: 1, lh: ['C3'], lhF: 5, chord: 'C', lyric: 'còn mãi' },
      { beat: 1, rh: ['D4', 'F4', 'A4'], rhF: 1, lh: ['D3'], lhF: 4, chord: 'Dm', lyric: 'trong tim' },
      { beat: 1, rh: ['G4', 'B4', 'D5'], rhF: 1, lh: ['G3'], lhF: 2, chord: 'G', lyric: 'không phai' }
    ]
  },
  {
    id: 'vpop-pho-dem',
    title: 'Phố Đêm (Vòng Thứ Buồn Am–Dm–G–C–F–E7)',
    artist: 'V-Pop Ballad • Giọng La Thứ',
    category: 'ballad',
    stage: 2,
    levelLabel: 'Cấp 2 • Đệm Giọng Thứ',
    meter: '4/4',
    bpm: 72,
    chordsUsed: ['Am', 'Dm', 'G', 'C', 'F', 'E7'],
    summary: 'Luyện hợp âm dẫn E7 (có phím đen G#4) hút cực mạnh về hợp âm chủ Am.',
    sections: [{ id: 'all', name: 'Toàn bài', startIdx: 0, endIdx: 5 }],
    steps: [
      { beat: 1, rh: ['A4', 'C5', 'E5'], rhF: 1, lh: ['A3'], lhF: 1, chord: 'Am', lyric: 'Phố đêm' },
      { beat: 1, rh: ['D4', 'F4', 'A4'], rhF: 1, lh: ['D3'], lhF: 4, chord: 'Dm', lyric: 'đèn vàng' },
      { beat: 1, rh: ['G4', 'B4', 'D5'], rhF: 1, lh: ['G3'], lhF: 2, chord: 'G', lyric: 'lặng lẽ' },
      { beat: 1, rh: ['C4', 'E4', 'G4'], rhF: 1, lh: ['C3'], lhF: 5, chord: 'C', lyric: 'bước chân' },
      { beat: 1, rh: ['E4', 'G#4', 'B4'], rhF: 1, lh: ['E3'], lhF: 3, chord: 'E7', lyric: 'chờ ai', tip: 'Chú ý phím đen Sol# (G#4)!' },
      { beat: 1, rh: ['A4', 'C5', 'E5'], rhF: 1, lh: ['A3'], lhF: 1, chord: 'Am', lyric: 'quay về' }
    ]
  },
  {
    id: 'vpop-thanh-xuan',
    title: 'Thanh Xuân Của Chúng Ta (Pop Chập 4/4)',
    artist: 'V-Pop Youth • Nhịp tươi sáng',
    category: 'vpop',
    stage: 2,
    levelLabel: 'Cấp 2 • Pop Chập 4/4',
    meter: '4/4',
    bpm: 96,
    chordsUsed: ['C', 'G', 'Am', 'F'],
    summary: 'Điệu Pop chập 4 phách đều đặn, năng lượng tích cực rất dễ vừa đàn vừa hát cùng bạn bè.',
    sections: [{ id: 'all', name: 'Toàn bài', startIdx: 0, endIdx: 7 }],
    steps: [
      { beat: 1, rh: ['C4', 'E4', 'G4'], rhF: 1, lh: ['C3'], lhF: 5, chord: 'C', lyric: 'Thanh xuân' },
      { beat: 3, rh: ['C4', 'E4', 'G4'], rhF: 1, lh: ['C3'], lhF: 5, chord: 'C', lyric: 'như cơn mưa' },
      { beat: 1, rh: ['G4', 'B4', 'D5'], rhF: 1, lh: ['G3'], lhF: 2, chord: 'G', lyric: 'rào qua' },
      { beat: 3, rh: ['G4', 'B4', 'D5'], rhF: 1, lh: ['G3'], lhF: 2, chord: 'G', lyric: 'sân trường' },
      { beat: 1, rh: ['A4', 'C5', 'E5'], rhF: 1, lh: ['A3'], lhF: 1, chord: 'Am', lyric: 'nụ cười' },
      { beat: 3, rh: ['A4', 'C5', 'E5'], rhF: 1, lh: ['A3'], lhF: 1, chord: 'Am', lyric: 'rạng rỡ' },
      { beat: 1, rh: ['F4', 'A4', 'C5'], rhF: 1, lh: ['F3'], lhF: 3, chord: 'F', lyric: 'mãi không' },
      { beat: 3, rh: ['C4', 'E4', 'G4'], rhF: 1, lh: ['C3'], lhF: 5, chord: 'C', lyric: 'quên!' }
    ]
  },
  {
    id: 'vpop-bui-phan-valse',
    title: 'Nhớ Ơn Thầy Cô (Valse 3/4 Trữ Tình)',
    artist: 'Đệm hát Valse 3/4 • C–F–G–Am',
    category: 'ballad',
    stage: 2,
    levelLabel: 'Cấp 2 • Valse 3/4 Nâng cao',
    meter: '3/4',
    bpm: 88,
    chordsUsed: ['C', 'F', 'G', 'Am'],
    summary: 'Mẫu đệm Valse 3/4 trữ tình áp dụng cho các bài hát học đường và nhạc trữ tình Việt Nam.',
    sections: [{ id: 'all', name: 'Toàn bài', startIdx: 0, endIdx: 5 }],
    steps: [
      { beat: 1, rh: ['E4', 'G4'], rhF: 2, lh: ['C3'], lhF: 5, chord: 'C', lyric: 'Khi thầy' },
      { beat: 2, rh: ['C5'], rhF: 5, lh: ['G3'], lhF: 1, chord: 'C', lyric: 'viết bảng' },
      { beat: 1, rh: ['A4', 'C5'], rhF: 2, lh: ['F3'], lhF: 3, chord: 'F', lyric: 'bụi phấn' },
      { beat: 2, rh: ['F4'], rhF: 1, lh: ['C3'], lhF: 5, chord: 'F', lyric: 'rơi rơi' },
      { beat: 1, rh: ['G4', 'B4'], rhF: 2, lh: ['G3'], lhF: 2, chord: 'G', lyric: 'trên tóc' },
      { beat: 1, rh: ['C4', 'E4', 'G4'], rhF: 1, lh: ['C3'], lhF: 5, chord: 'C', lyric: 'thầy' }
    ]
  },
  {
    id: 'vpop-dem-khuya',
    title: 'Đêm Khuya & Đàn Piano (Slow Surf 4/4)',
    artist: 'Ballad Đêm • Vòng F–G–Em–Am',
    category: 'vpop',
    stage: 3,
    levelLabel: 'Cấp 3 • Vòng V-Pop Hit 4–5–3–6',
    meter: '4/4',
    bpm: 74,
    chordsUsed: ['F', 'G', 'Em', 'Am'],
    summary: 'Vòng hòa âm 4–5–3–6 (F–G–Em–Am) nổi tiếng nhất nhạc trẻ Việt Nam & C-Pop/K-Pop!',
    sections: [{ id: 'all', name: 'Toàn bài', startIdx: 0, endIdx: 7 }],
    steps: [
      { beat: 1, rh: ['A4', 'C5'], rhF: 2, lh: ['F3'], lhF: 3, chord: 'F', lyric: 'Đêm khuya' },
      { beat: 3, rh: ['F4', 'A4'], rhF: 1, lh: ['C3'], lhF: 5, chord: 'F', lyric: 'lắng nghe' },
      { beat: 1, rh: ['B4', 'D5'], rhF: 2, lh: ['G3'], lhF: 2, chord: 'G', lyric: 'tiếng đàn' },
      { beat: 3, rh: ['G4', 'B4'], rhF: 1, lh: ['D3'], lhF: 4, chord: 'G', lyric: 'ngân vang' },
      { beat: 1, rh: ['G4', 'B4'], rhF: 2, lh: ['E3'], lhF: 3, chord: 'Em', lyric: 'kể chuyện' },
      { beat: 3, rh: ['E4', 'G4'], rhF: 1, lh: ['B3'], lhF: 1, chord: 'Em', lyric: 'hai ta' },
      { beat: 1, rh: ['C5', 'E5'], rhF: 3, lh: ['A3'], lhF: 1, chord: 'Am', lyric: 'một thời' },
      { beat: 3, rh: ['A4', 'C5'], rhF: 1, lh: ['E3'], lhF: 4, chord: 'Am', lyric: 'yêu thương' }
    ]
  },
  {
    id: 'vpop-bien-xanh',
    title: 'Biển Xanh & Nắng Vàng (Điệu 2/4 Vui Tươi)',
    artist: 'Acoustic Pop 2/4',
    category: 'vpop',
    stage: 2,
    levelLabel: 'Cấp 2 • Điệu 2/4 Rộn ràng',
    meter: '2/4',
    bpm: 104,
    chordsUsed: ['C', 'F', 'G'],
    summary: 'Luyện phản xạ nhịp 2/4 (Bùm – Chát) nhanh gọn cho các bài hát du lịch, cắm trại.',
    sections: [{ id: 'all', name: 'Toàn bài', startIdx: 0, endIdx: 5 }],
    steps: [
      { beat: 1, rh: ['E4', 'G4'], rhF: 2, lh: ['C3'], lhF: 5, chord: 'C', lyric: 'Biển xanh' },
      { beat: 2, rh: ['C5'], rhF: 5, lh: ['G3'], lhF: 1, chord: 'C', lyric: 'vẫy gọi' },
      { beat: 1, rh: ['F4', 'A4'], rhF: 2, lh: ['F3'], lhF: 3, chord: 'F', lyric: 'nắng vàng' },
      { beat: 2, rh: ['C5'], rhF: 5, lh: ['C3'], lhF: 5, chord: 'F', lyric: 'rực rỡ' },
      { beat: 1, rh: ['G4', 'B4'], rhF: 2, lh: ['G3'], lhF: 2, chord: 'G', lyric: 'hát lên' },
      { beat: 2, rh: ['C4', 'E4', 'G4'], rhF: 1, lh: ['C3'], lhF: 5, chord: 'C', lyric: 'nào!' }
    ]
  },
  {
    id: 'vpop-loi-hua',
    title: 'Lời Hứa Tháng Năm (Ballad Rải 1–5–8)',
    artist: 'V-Pop Ballad • Tay trái rải rộng',
    category: 'ballad',
    stage: 3,
    levelLabel: 'Cấp 3 • Tay trái rải 1–5–8',
    meter: '4/4',
    bpm: 74,
    chordsUsed: ['C', 'Em', 'Am', 'F', 'G'],
    summary: 'Kết hợp rải tay trái 1–5–8 mượt mà cùng giai điệu tay phải ngân vang.',
    sections: [{ id: 'all', name: 'Toàn bài', startIdx: 0, endIdx: 7 }],
    steps: [
      { beat: 1, rh: ['G4'], rhF: 2, lh: ['C3'], lhF: 5, chord: 'C', lyric: 'Tháng năm' },
      { beat: 2, rh: ['C5'], rhF: 5, lh: ['G3'], lhF: 2, chord: 'C', lyric: 'trôi qua' },
      { beat: 1, rh: ['B4'], rhF: 4, lh: ['E3'], lhF: 4, chord: 'Em', lyric: 'lời hứa' },
      { beat: 2, rh: ['G4'], rhF: 2, lh: ['B3'], lhF: 1, chord: 'Em', lyric: 'còn đây' },
      { beat: 1, rh: ['A4'], rhF: 3, lh: ['F3'], lhF: 3, chord: 'F', lyric: 'dẫu bao' },
      { beat: 2, rh: ['C5'], rhF: 5, lh: ['C4'], lhF: 1, chord: 'F', lyric: 'đổi thay' },
      { beat: 1, rh: ['B4'], rhF: 4, lh: ['G3'], lhF: 2, chord: 'G', lyric: 'vẫn mãi' },
      { beat: 3, rh: ['C5'], rhF: 5, lh: ['C3'], lhF: 5, chord: 'C', lyric: 'bên nhau' }
    ]
  },
  {
    id: 'vpop-jazz-251',
    title: 'Quán Cà Phê Góc Phố (Vòng 2–5–1 Jazz Pop)',
    artist: 'Acoustic Chill • Dm7 – G7 – Cmaj7',
    category: 'vpop',
    stage: 3,
    levelLabel: 'Cấp 3 • Hòa âm 2–5–1',
    meter: '4/4',
    bpm: 80,
    chordsUsed: ['Dm', 'G7', 'Cmaj7', 'Fmaj7'],
    summary: 'Học vòng hòa âm 2–5–1 kinh điển tạo cảm giác thư giãn kiểu nhạc Acoustic quán cà phê.',
    sections: [{ id: 'all', name: 'Toàn bài', startIdx: 0, endIdx: 5 }],
    steps: [
      { beat: 1, rh: ['F4', 'A4', 'C5'], rhF: 1, lh: ['D3'], lhF: 4, chord: 'Dm', lyric: 'Góc phố' },
      { beat: 1, rh: ['F4', 'G4', 'B4'], rhF: 1, lh: ['G3'], lhF: 2, chord: 'G7', lyric: 'nhỏ quen' },
      { beat: 1, rh: ['E4', 'G4', 'B4'], rhF: 1, lh: ['C3'], lhF: 5, chord: 'Cmaj7', lyric: 'nhạc chill' },
      { beat: 1, rh: ['E4', 'A4', 'C5'], rhF: 1, lh: ['A3'], lhF: 1, chord: 'Am', lyric: 'dịu êm' },
      { beat: 1, rh: ['F4', 'A4', 'C5'], rhF: 1, lh: ['D3'], lhF: 4, chord: 'Dm', lyric: 'một chiều' },
      { beat: 1, rh: ['E4', 'G4', 'B4'], rhF: 1, lh: ['C3'], lhF: 5, chord: 'Cmaj7', lyric: 'bình yên' }
    ]
  },
  {
    id: 'vpop-giai-dieu-mua-xuan',
    title: 'Giai Điệu Mùa Xuân (Pop Tươi Sáng)',
    artist: 'V-Pop Xuân • C–G–F–G–C',
    category: 'vpop',
    stage: 1,
    levelLabel: 'Cấp 1 • Nhạc Xuân vui tươi',
    meter: '4/4',
    bpm: 100,
    chordsUsed: ['C', 'F', 'G'],
    summary: 'Giai điệu vui tươi, dễ nhớ, chỉ dùng 3 hợp âm trưởng C–F–G.',
    sections: [{ id: 'all', name: 'Toàn bài', startIdx: 0, endIdx: 5 }],
    steps: [
      { beat: 1, rh: ['E4', 'G4'], rhF: 2, lh: ['C3'], lhF: 5, chord: 'C', lyric: 'Xuân đã' },
      { beat: 3, rh: ['C5'], rhF: 5, lh: ['C3'], lhF: 5, chord: 'C', lyric: 'về rồi' },
      { beat: 1, rh: ['A4', 'C5'], rhF: 3, lh: ['F3'], lhF: 3, chord: 'F', lyric: 'hoa nở' },
      { beat: 3, rh: ['G4'], rhF: 2, lh: ['C3'], lhF: 5, chord: 'C', lyric: 'khắp nơi' },
      { beat: 1, rh: ['D4', 'G4', 'B4'], rhF: 1, lh: ['G3'], lhF: 2, chord: 'G', lyric: 'chúc nhau' },
      { beat: 3, rh: ['C4', 'E4', 'G4'], rhF: 1, lh: ['C3'], lhF: 5, chord: 'C', lyric: 'an vui!' }
    ]
  },
  {
    id: 'vpop-hoang-hon',
    title: 'Hoàng Hôn Tím (Ballad Đảo Phách)',
    artist: 'V-Pop Ballad • Am–F–C–G',
    category: 'ballad',
    stage: 3,
    levelLabel: 'Cấp 3 • Biểu diễn Đệm hát',
    meter: '4/4',
    bpm: 76,
    chordsUsed: ['Am', 'F', 'C', 'G'],
    summary: 'Vòng Am–F–C–G (6–4–1–5) cực kỳ giàu cảm xúc cho các bản Ballad cao trào.',
    sections: [{ id: 'all', name: 'Toàn bài', startIdx: 0, endIdx: 7 }],
    steps: [
      { beat: 1, rh: ['E5'], rhF: 5, lh: ['A3'], lhF: 1, chord: 'Am', lyric: 'Hoàng hôn' },
      { beat: 3, rh: ['C5'], rhF: 3, lh: ['E3'], lhF: 4, chord: 'Am', lyric: 'buông xuống' },
      { beat: 1, rh: ['A4', 'C5'], rhF: 2, lh: ['F3'], lhF: 3, chord: 'F', lyric: 'chân trời' },
      { beat: 3, rh: ['A4'], rhF: 2, lh: ['C3'], lhF: 5, chord: 'F', lyric: 'xa xăm' },
      { beat: 1, rh: ['G4', 'C5'], rhF: 1, lh: ['C3'], lhF: 5, chord: 'C', lyric: 'nhớ về' },
      { beat: 3, rh: ['E4'], rhF: 1, lh: ['G3'], lhF: 2, chord: 'C', lyric: 'ngày ấy' },
      { beat: 1, rh: ['G4', 'B4'], rhF: 2, lh: ['G3'], lhF: 2, chord: 'G', lyric: 'đôi ta' },
      { beat: 3, rh: ['A4', 'C5'], rhF: 2, lh: ['A3'], lhF: 1, chord: 'Am', lyric: 'mãi nhớ' }
    ]
  },
  {
    id: 'vpop-giac-mo-trua',
    title: 'Giấc Mơ Trưa — Giáng Son & Thùy Chi (Bản Gốc 3 Trang)',
    artist: 'Giáng Son • Thơ: Nguyễn Vĩnh Tiến • Soạn Piano: Việt Hùng',
    category: 'ballad',
    stage: 3,
    levelLabel: 'Cấp 3 • Bản Nhạc Đầy Đủ 25 Ô Nhịp',
    meter: '4/4',
    bpm: 60,
    chordsUsed: ['C', 'Am', 'Dm', 'G', 'G/B', 'F', 'Gsus', 'D', 'Cadd9'],
    summary: 'Bản gốc chuẩn ♩=60 nhịp 4/4 giọng Đô trưởng: đầy đủ 5 đoạn Intro, Phiên khúc 1–2, Điệp khúc và Coda kèm 3 trang ảnh bản nhạc gốc.',
    youtubeUrl: 'https://www.youtube.com/results?search_query=giac+mo+trua+piano+hung+music',
    sheetImages: ['./sheets/giac-mo-trua-p1.jpg', './sheets/giac-mo-trua-p2.jpg', './sheets/giac-mo-trua-p3.png'],
    sections: [
      { id: 'all', name: 'Toàn bài (25 bước)', startIdx: 0, endIdx: 24 },
      { id: 'intro', name: 'Intro (Ô 1–5)', startIdx: 0, endIdx: 4 },
      { id: 'v1', name: 'Verse 1: Em nằm em nhớ (Ô 6–9)', startIdx: 5, endIdx: 9 },
      { id: 'v2', name: 'Verse 2: Em về nơi ấy (Ô 10–13)', startIdx: 10, endIdx: 14 },
      { id: 'chorus', name: 'Điệp khúc: Và gió theo em (Ô 14–19)', startIdx: 15, endIdx: 19 },
      { id: 'coda', name: 'Coda: Một tiếng chuông chùa (Ô 20–25)', startIdx: 20, endIdx: 24 }
    ],
    steps: [
      // INTRO (Ô 1–5)
      { beat: 1, rh: ['G4', 'C5'], rhF: 5, lh: ['C3', 'G3'], lhF: 5, chord: 'C', lyric: 'Intro (C)', tip: '♩=60 thật chậm rãi, bật Pedal ngân tiếng' },
      { beat: 1, rh: ['E5', 'D5'], rhF: 5, lh: ['A3', 'E3'], lhF: 5, chord: 'Am', lyric: 'Intro (Am)' },
      { beat: 1, rh: ['C5', 'A4'], rhF: 3, lh: ['D3', 'A3'], lhF: 5, chord: 'Dm', lyric: 'Intro (Dm)' },
      { beat: 1, rh: ['A4', 'G4'], rhF: 2, lh: ['D3', 'F3'], lhF: 4, chord: 'Dm', lyric: 'Intro (Dm)' },
      { beat: 3, rh: ['G4', 'A4', 'G4'], rhF: 2, lh: ['G3'], lhF: 2, chord: 'G', lyric: 'Em nằm em', tip: 'Lấy đà vào câu hát đầu tiên' },
      // VERSE 1 (Ô 6–9)
      { beat: 1, rh: ['C5'], rhF: 4, lh: ['C3', 'G3'], lhF: 5, chord: 'C', lyric: 'nhớ một ngày' },
      { beat: 3, rh: ['D5', 'E5'], rhF: 5, lh: ['B3'], lhF: 2, chord: 'G/B', lyric: 'trong veo, một' },
      { beat: 1, rh: ['C5', 'A4'], rhF: 3, lh: ['A3'], lhF: 3, chord: 'Am', lyric: 'mùa nghiêng nghiêng' },
      { beat: 1, rh: ['D5', 'B4'], rhF: 4, lh: ['G3', 'D3'], lhF: 5, chord: 'G', lyric: 'cánh đồng xa mờ' },
      { beat: 1, rh: ['A4', 'C5'], rhF: 3, lh: ['F3', 'C3'], lhF: 5, chord: 'F', lyric: 'cánh cò nghiêng cuối trời' },
      // VERSE 2 (Ô 10–13)
      { beat: 1, rh: ['G4'], rhF: 1, lh: ['G3', 'C4'], lhF: 5, chord: 'Gsus', lyric: 'Em về nơi', tip: 'Hợp âm Gsus mở nhẹ sang G' },
      { beat: 1, rh: ['C5'], rhF: 4, lh: ['C3', 'G3'], lhF: 5, chord: 'C', lyric: 'ấy, một bờ' },
      { beat: 3, rh: ['D5', 'E5'], rhF: 5, lh: ['B3', 'A3'], lhF: 2, chord: 'G/B', lyric: 'vai xanh, dòng tóc xanh' },
      { beat: 1, rh: ['D5', 'C5'], rhF: 4, lh: ['G3', 'F3'], lhF: 3, chord: 'G', lyric: 'đó là chân trời' },
      { beat: 1, rh: ['A4', 'F#4'], rhF: 2, lh: ['D3', 'A3'], lhF: 5, chord: 'D', lyric: 'hay là mưa cuối trời', tip: 'Chú ý phím đen Fa♯ (F#4) của hợp âm D trưởng!' },
      // ĐIỆP KHÚC (Ô 14–19)
      { beat: 1, rh: ['G4', 'C5', 'E5'], rhF: 5, lh: ['C3', 'G3'], lhF: 5, chord: 'C', lyric: 'Và gió theo em trôi', tip: 'Điệp khúc ngân vang và đầy đặn hơn' },
      { beat: 1, rh: ['E5', 'D5', 'C5'], rhF: 4, lh: ['A3', 'E3'], lhF: 5, chord: 'Am', lyric: 'bên dòng sông vắng' },
      { beat: 1, rh: ['D5', 'C5', 'A4'], rhF: 3, lh: ['D3', 'A3'], lhF: 5, chord: 'Dm', lyric: 'những miền xanh thẳm' },
      { beat: 1, rh: ['A4', 'C5', 'A4'], rhF: 2, lh: ['D3', 'F3'], lhF: 4, chord: 'Dm', lyric: 'những lần em buồn' },
      { beat: 1, rh: ['G4', 'A4', 'G4'], rhF: 1, lh: ['G3', 'D3'], lhF: 5, chord: 'Gsus', lyric: 'Từng dấu chân về' },
      // CODA (Ô 20–25)
      { beat: 1, rh: ['C5', 'E5'], rhF: 5, lh: ['C3', 'G3'], lhF: 5, chord: 'C', lyric: 'một tiếng chuông chùa' },
      { beat: 1, rh: ['A4', 'C5'], rhF: 3, lh: ['D3', 'A3'], lhF: 5, chord: 'Dm', lyric: 'Này giấc mơ trưa' },
      { beat: 1, rh: ['G4', 'A4'], rhF: 2, lh: ['G3', 'C4'], lhF: 5, chord: 'Gsus', lyric: 'bao giờ em về' },
      { beat: 1, rh: ['D5', 'E5', 'G5'], rhF: 5, lh: ['C3', 'G3'], lhF: 5, chord: 'Cadd9', lyric: 'một tiếng chuông chùa', tip: 'Rải nhẹ hợp âm Cadd9 bay bổng' },
      { beat: 1, rh: ['C5', 'E5', 'G5'], rhF: 5, lh: ['C3'], lhF: 5, chord: 'C', lyric: 'Kết bài (C)', tip: 'Giữ Pedal ngân dài cho đến khi tan hẳn' }
    ]
  },

  // ==================== 5 BÀI CỔ ĐIỂN NỀN TẢNG ====================
  {
    id: 'ode-to-joy',
    title: 'Ode to Joy — Beethoven (2 Tay)',
    artist: 'Ludwig van Beethoven',
    category: 'classical',
    stage: 1,
    levelLabel: 'Cấp 1 • Cổ điển Nhập môn',
    meter: '4/4',
    bpm: 84,
    chordsUsed: ['C', 'G'],
    summary: 'Tác phẩm nhập môn 2 tay số 1 thế giới: Tay phải vị trí 5 ngón C4–G4, tay trái giữ Bass C3 / G3.',
    youtubeUrl: 'https://www.youtube.com/results?search_query=ode+to+joy+easy+piano+tutorial+both+hands',
    sections: [
      { id: 'all', name: 'Toàn bài (12 bước)', startIdx: 0, endIdx: 11 },
      { id: 'a', name: 'Câu A', startIdx: 0, endIdx: 5 },
      { id: 'b', name: 'Câu B', startIdx: 6, endIdx: 11 }
    ],
    steps: [
      { beat: 1, rh: ['E4'], rhF: 3, lh: ['C3'], lhF: 5, chord: 'C' },
      { beat: 2, rh: ['E4'], rhF: 3, lh: [], chord: 'C' },
      { beat: 3, rh: ['F4'], rhF: 4, lh: [], chord: 'C' },
      { beat: 4, rh: ['G4'], rhF: 5, lh: [], chord: 'C' },
      { beat: 1, rh: ['G4'], rhF: 5, lh: ['G3'], lhF: 1, chord: 'G' },
      { beat: 2, rh: ['F4'], rhF: 4, lh: [], chord: 'G' },
      { beat: 3, rh: ['E4'], rhF: 3, lh: [], chord: 'G' },
      { beat: 4, rh: ['D4'], rhF: 2, lh: [], chord: 'G' },
      { beat: 1, rh: ['C4'], rhF: 1, lh: ['C3'], lhF: 5, chord: 'C' },
      { beat: 2, rh: ['D4'], rhF: 2, lh: [], chord: 'C' },
      { beat: 3, rh: ['E4'], rhF: 3, lh: ['G3'], lhF: 1, chord: 'G' },
      { beat: 4, rh: ['C4'], rhF: 1, lh: ['C3'], lhF: 5, chord: 'C' }
    ]
  },
  {
    id: 'canon-in-c',
    title: 'Canon in C — Pachelbel (2 Tay)',
    artist: 'Johann Pachelbel',
    category: 'classical',
    stage: 2,
    levelLabel: 'Cấp 2 • Cổ điển Bất hủ',
    meter: '4/4',
    bpm: 74,
    chordsUsed: ['C', 'G', 'Am', 'Em', 'F'],
    summary: 'Vòng hòa âm Canon kinh điển giúp luyện sự phối hợp mượt mà giữa 2 tay.',
    youtubeUrl: 'https://www.youtube.com/results?search_query=canon+in+c+easy+piano+tutorial',
    sections: [{ id: 'all', name: 'Toàn bài', startIdx: 0, endIdx: 7 }],
    steps: [
      { beat: 1, rh: ['E5'], rhF: 5, lh: ['C3'], lhF: 5, chord: 'C' },
      { beat: 1, rh: ['D5'], rhF: 4, lh: ['G3'], lhF: 2, chord: 'G' },
      { beat: 1, rh: ['C5'], rhF: 3, lh: ['A3'], lhF: 1, chord: 'Am' },
      { beat: 1, rh: ['B4'], rhF: 2, lh: ['E3'], lhF: 4, chord: 'Em' },
      { beat: 1, rh: ['A4'], rhF: 2, lh: ['F3'], lhF: 3, chord: 'F' },
      { beat: 1, rh: ['G4'], rhF: 1, lh: ['C3'], lhF: 5, chord: 'C' },
      { beat: 1, rh: ['A4'], rhF: 2, lh: ['F3'], lhF: 3, chord: 'F' },
      { beat: 1, rh: ['B4'], rhF: 3, lh: ['G3'], lhF: 2, chord: 'G' }
    ]
  },
  {
    id: 'fur-elise-easy',
    title: 'Für Elise (Đoạn Mở Đầu Kinh Điển)',
    artist: 'Ludwig van Beethoven',
    category: 'classical',
    stage: 2,
    levelLabel: 'Cấp 2 • Luyện Phím Đen',
    meter: '3/4',
    bpm: 80,
    chordsUsed: ['Am', 'E7'],
    summary: 'Làm quen phím đen D#5 và kỹ thuật chuyển tay linh hoạt trong tuyệt tác của Beethoven.',
    youtubeUrl: 'https://www.youtube.com/results?search_query=fur+elise+easy+piano+tutorial',
    sections: [{ id: 'all', name: 'Chủ đề chính', startIdx: 0, endIdx: 8 }],
    steps: [
      { beat: 1, rh: ['E5'], rhF: 5, lh: [], chord: 'Am' },
      { beat: 2, rh: ['D#5'], rhF: 4, lh: [], chord: 'Am', tip: 'Bấm phím đen Rê#5 bằng ngón 4' },
      { beat: 3, rh: ['E5'], rhF: 5, lh: [], chord: 'Am' },
      { beat: 1, rh: ['D#5'], rhF: 4, lh: [], chord: 'Am' },
      { beat: 2, rh: ['E5'], rhF: 5, lh: [], chord: 'Am' },
      { beat: 3, rh: ['B4'], rhF: 2, lh: [], chord: 'Am' },
      { beat: 1, rh: ['D5'], rhF: 4, lh: [], chord: 'Am' },
      { beat: 2, rh: ['C5'], rhF: 3, lh: [], chord: 'Am' },
      { beat: 3, rh: ['A4'], rhF: 1, lh: ['A3'], lhF: 5, chord: 'Am', tip: 'Rơi đúng phách mạnh cùng tay trái A3' }
    ]
  },
  {
    id: 'minuet-in-g',
    title: 'Minuet in G (Bản C Major • 2 Tay)',
    artist: 'J. S. Bach',
    category: 'classical',
    stage: 2,
    levelLabel: 'Cấp 2 • Độc lập 2 Tay',
    meter: '3/4',
    bpm: 92,
    chordsUsed: ['C', 'F', 'G'],
    summary: 'Bài tập kinh điển của Bach giúp tay trái và tay phải di chuyển độc lập đầy thanh lịch.',
    sections: [{ id: 'all', name: 'Chủ đề chính', startIdx: 0, endIdx: 7 }],
    steps: [
      { beat: 1, rh: ['G4'], rhF: 5, lh: ['C3'], lhF: 5, chord: 'C' },
      { beat: 2, rh: ['C4'], rhF: 1, lh: [], chord: 'C' },
      { beat: 3, rh: ['D4'], rhF: 2, lh: [], chord: 'C' },
      { beat: 1, rh: ['E4'], rhF: 3, lh: ['G3'], lhF: 1, chord: 'C' },
      { beat: 2, rh: ['F4'], rhF: 4, lh: [], chord: 'F' },
      { beat: 3, rh: ['G4'], rhF: 5, lh: [], chord: 'G' },
      { beat: 1, rh: ['C4'], rhF: 1, lh: ['F3'], lhF: 3, chord: 'F' },
      { beat: 2, rh: ['C4'], rhF: 1, lh: ['C3'], lhF: 5, chord: 'C' }
    ]
  },
  {
    id: 'river-flows-intro',
    title: 'River Flows in You (Chủ Đề C Major)',
    artist: 'Yiruma',
    category: 'classical',
    stage: 3,
    levelLabel: 'Cấp 3 • New Age Biểu diễn',
    meter: '4/4',
    bpm: 74,
    chordsUsed: ['Am', 'F', 'C', 'G'],
    summary: 'Bản Piano hiện đại được yêu thích nhất thế giới, chuyển về giọng C Major/Am cho người mới dễ chinh phục.',
    youtubeUrl: 'https://www.youtube.com/results?search_query=river+flows+in+you+easy+piano+C+major',
    sections: [{ id: 'all', name: 'Chủ đề chính', startIdx: 0, endIdx: 7 }],
    steps: [
      { beat: 1, rh: ['A4'], rhF: 3, lh: ['A3'], lhF: 5, chord: 'Am' },
      { beat: 2, rh: ['G4'], rhF: 2, lh: ['E3'], lhF: 2, chord: 'Am' },
      { beat: 3, rh: ['A4'], rhF: 3, lh: ['A3'], lhF: 1, chord: 'Am' },
      { beat: 4, rh: ['E4'], rhF: 1, lh: [], chord: 'Am' },
      { beat: 1, rh: ['A4'], rhF: 3, lh: ['F3'], lhF: 5, chord: 'F' },
      { beat: 2, rh: ['G4'], rhF: 2, lh: ['C3'], lhF: 2, chord: 'F' },
      { beat: 3, rh: ['A4'], rhF: 3, lh: ['C3'], lhF: 5, chord: 'C' },
      { beat: 4, rh: ['G4'], rhF: 2, lh: ['G3'], lhF: 2, chord: 'G' }
    ]
  }
];

export const SONGS_LIBRARY: SongLesson[] = [...BASE_SONGS, ...VIETNAM_BALLADS_12];
