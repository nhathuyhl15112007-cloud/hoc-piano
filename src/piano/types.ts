export type ClefMode = 'treble' | 'bass' | 'grand';
export type KeyboardRange = '10' | '15' | 'twohand';
export type LabelMode = 'vn' | 'intl' | 'none';
export type HandMode = 'demo' | 'rh' | 'lh' | 'both';
export type SongCategory = 'vpop' | 'ballad' | 'classical';

export interface NoteDef {
  id: string;
  vn: string;
  intl: string;
  freq: number;
  black: boolean;
  kbd: string;
  clef: 'bass' | 'treble';
  pairGroup?: 2 | 3;
  staffY?: number;
  ledger?: boolean;
  bassStaffY?: number;
  bassLedger?: boolean;
}

export interface LessonNoteItem {
  notes: string[];
  dur: 'q' | 'h' | 'w';
  hand: 'RH' | 'LH' | 'BOTH';
  rhFinger?: number;
  lhFinger?: number;
  label?: string;
}

export interface DailyLesson {
  day: number;
  stage: 1 | 2 | 3;
  week: number;
  title: string;
  method: string;
  clefMode: ClefMode;
  bpm: number;
  theory: string;
  tip: string;
  postureNote: string;
  items: LessonNoteItem[];
  recommendedSongId?: string;
}

export interface SongSection {
  id: string;
  name: string;
  startIdx: number;
  endIdx: number;
}

export interface SongStep {
  beat: number;
  rh: string[];
  rhF?: number;
  lh: string[];
  lhF?: number;
  chord?: string;
  lyric?: string;
  tip?: string;
}

export interface SongLesson {
  id: string;
  title: string;
  artist: string;
  category: SongCategory;
  stage: 1 | 2 | 3;
  levelLabel: string;
  meter: '4/4' | '3/4' | '2/4';
  bpm: number;
  chordsUsed: string[];
  summary: string;
  youtubeUrl?: string;
  sheetImages?: string[];
  sections: SongSection[];
  steps: SongStep[];
}

export interface UserProgress {
  dayStars: Record<number, number>;     // day (1..90) -> 1 | 2 | 3
  songStars: Record<string, number>;    // songId -> 1 | 2 | 3
  streakDays: number;
  lastPracticeDate: string;             // YYYY-MM-DD
  practiceSecondsToday: number;
  studentName: string;
}
