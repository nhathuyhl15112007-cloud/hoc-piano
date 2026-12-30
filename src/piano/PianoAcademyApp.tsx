import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Award, BookOpen, CalendarDays, FileText, Flame, Layers, Maximize2, Mic, MicOff, Minimize2, Moon, Music, Play,
  RotateCcw, Sliders, Sparkles, Square, Star, Sun, Usb, Volume2, VolumeX, Youtube
} from 'lucide-react';
import { pianoAudio } from './audio';
import { MicPitchListener } from './micPitch';
import { CURRICULUM_90_DAYS, STAGES } from './data/curriculum90';
import { NOTE_MAP, NOTES_CATALOG } from './data/notes';
import { SONGS_LIBRARY } from './data/songsLibrary';
import { CertificateModal } from './components/CertificateModal';
import { GrandStaffSvg, type StaffRenderItem } from './components/GrandStaffSvg';
import { HandPostureGuide } from './components/HandPostureGuide';
import { PianoKeyboard } from './components/PianoKeyboard';
import { generateRandomSightItems, SightReadingProTab, type SightProMode } from './components/SightReadingProTab';
import { FIVE_FINGER_SEQ, PracticeCoachTab } from './components/PracticeCoachTab';
import { HarmonyStudioTab } from './components/HarmonyStudioTab';
import { LeadSheetStudioTab } from './components/LeadSheetStudioTab';
import { SheetImageViewer } from './components/SheetImageViewer';
import type { ClefMode, HandMode, KeyboardRange, LabelMode, SongCategory, UserProgress } from './types';

const STORAGE_KEY = 'piano_academy_90d_v1';

function getTodayStr() {
  return new Date().toISOString().slice(0, 10);
}

function loadInitialProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<UserProgress>;
      return {
        dayStars: parsed.dayStars || {},
        songStars: parsed.songStars || {},
        streakDays: parsed.streakDays || 1,
        lastPracticeDate: parsed.lastPracticeDate || getTodayStr(),
        practiceSecondsToday: parsed.lastPracticeDate === getTodayStr() ? parsed.practiceSecondsToday || 0 : 0,
        studentName: parsed.studentName || 'Học viên Piano'
      };
    }
  } catch {
    // ignore storage errors
  }
  return {
    dayStars: {},
    songStars: {},
    streakDays: 1,
    lastPracticeDate: getTodayStr(),
    practiceSecondsToday: 0,
    studentName: 'Học viên Piano'
  };
}

export const PianoAcademyApp: React.FC = () => {
  const [progress, setProgress] = useState<UserProgress>(loadInitialProgress);
  const [mainTab, setMainTab] = useState<'coach' | 'curriculum' | 'songs' | 'sightpro' | 'leadsheet' | 'sandbox'>('coach');
  const [darkStudio, setDarkStudio] = useState<boolean>(() => localStorage.getItem('piano_dark_studio') === '1');
  const [focusMode, setFocusMode] = useState(false);
  const [midiDevice, setMidiDevice] = useState<string | null>(null);
  const [micActive, setMicActive] = useState(false);
  const [micLiveNote, setMicLiveNote] = useState<string | null>(null);
  const [micLevel, setMicLevel] = useState(0);
  const micListenerRef = useRef<MicPitchListener | null>(null);

  // Keyboard & Audio UI State
  const [kbRange, setKbRange] = useState<KeyboardRange>('twohand');
  const [labelMode, setLabelMode] = useState<LabelMode>('vn');
  const [showKbdHints, setShowKbdHints] = useState(true);
  const [muted, setMuted] = useState(false);
  const [tone, setTone] = useState<'warm' | 'bright'>('warm');
  const [sustain, setSustain] = useState(false);
  const [activeNotes, setActiveNotes] = useState<Set<string>>(new Set());
  const [feedbackNote, setFeedbackNote] = useState<{ id: string; status: 'correct' | 'wrong' } | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  // 90-Day Curriculum State
  const [selectedStage, setSelectedStage] = useState<1 | 2 | 3>(1);
  const [selectedDay, setSelectedDay] = useState<number>(() => {
    const firstUndone = CURRICULUM_90_DAYS.find((d) => !loadInitialProgress().dayStars[d.day]);
    return firstUndone ? firstUndone.day : 1;
  });
  const [dayPracticeActive, setDayPracticeActive] = useState(false);
  const [dayShowNames, setDayShowNames] = useState(true);
  const [dayStepIdx, setDayStepIdx] = useState(0);
  const [dayPressedSet, setDayPressedSet] = useState<Set<string>>(new Set());
  const [dayCorrect, setDayCorrect] = useState(0);
  const [dayWrong, setDayWrong] = useState(0);
  const [certStage, setCertStage] = useState<1 | 2 | 3 | null>(null);

  // 20-Song Library State
  const [songFilter, setSongFilter] = useState<'all' | 'album25' | SongCategory>('all');
  const [selectedSongId, setSelectedSongId] = useState<string>(SONGS_LIBRARY[0].id);
  const [songSectionIdx, setSongSectionIdx] = useState(0);
  const [songMode, setSongMode] = useState<HandMode>('both');
  const [songLoop, setSongLoop] = useState(true);
  const [songSpeed, setSongSpeed] = useState(0.85);
  const [songRunning, setSongRunning] = useState(false);
  const [songStepIdx, setSongStepIdx] = useState(0);
  const [songViewMode, setSongViewMode] = useState<'staff' | 'sheet'>('staff');
  const [songPressedSet, setSongPressedSet] = useState<Set<string>>(new Set());
  const [songCorrect, setSongCorrect] = useState(0);
  const [songWrong, setSongWrong] = useState(0);

  // Sandbox (Harmony Studio & Ear) State
  const [harmonyRh, setHarmonyRh] = useState<string[]>(['C4', 'D4', 'G4']);
  const [harmonyLh, setHarmonyLh] = useState<string[]>(['C3']);
  const [earTarget, setEarTarget] = useState('C4');
  const [earFeedback, setEarFeedback] = useState('Bấm "Nghe nốt" rồi bấm đúng phím trên đàn!');

  // Sight-Reading Pro Tab State
  const [sightProMode, setSightProMode] = useState<SightProMode>('endless');
  const [sightProClef, setSightProClef] = useState<ClefMode>('treble');
  const [sightProMeter, setSightProMeter] = useState<'4/4' | '3/4' | '2/4'>('4/4');
  const [sightProItems, setSightProItems] = useState<StaffRenderItem[]>(() => generateRandomSightItems('treble', 8));
  const [sightProIdx, setSightProIdx] = useState(0);
  const [sightProPressed, setSightProPressed] = useState<Set<string>>(new Set());
  const [sightProStreak, setSightProStreak] = useState(0);
  const [sightProRunning, setSightProRunning] = useState(false);
  const [sightProBpm, setSightProBpm] = useState(72);

  // Practice Coach (Five-Finger Rule of 3 + Recorder) State
  const [isRecording, setIsRecording] = useState(false);
  const [recordStartTs, setRecordStartTs] = useState(0);
  const [recordedEvents, setRecordedEvents] = useState<Array<{ noteId: string; timeMs: number }>>([]);
  const [fiveFingerActive, setFiveFingerActive] = useState(false);
  const [fiveFingerIdx, setFiveFingerIdx] = useState(0);
  const [fiveFingerCleanRuns, setFiveFingerCleanRuns] = useState(0);
  const [fiveFingerBpm, setFiveFingerBpm] = useState(66);

  const demoTimerRef = useRef<number | null>(null);
  const sightTempoTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToastMsg = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2600);
  }, []);

  // Persist progress
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore
    }
  }, [progress]);

  // Daily practice timer
  useEffect(() => {
    const id = window.setInterval(() => {
      setProgress((prev) => ({
        ...prev,
        lastPracticeDate: getTodayStr(),
        practiceSecondsToday: prev.practiceSecondsToday + 1
      }));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const stopSongDemo = useCallback(() => {
    if (demoTimerRef.current) {
      window.clearInterval(demoTimerRef.current);
      demoTimerRef.current = null;
    }
    if (sightTempoTimerRef.current) {
      window.clearInterval(sightTempoTimerRef.current);
      sightTempoTimerRef.current = null;
    }
    setSongRunning(false);
    setSightProRunning(false);
  }, []);

  useEffect(() => () => stopSongDemo(), [stopSongDemo]);

  const currentDayLesson = CURRICULUM_90_DAYS[selectedDay - 1];
  const currentSong = useMemo(
    () => SONGS_LIBRARY.find((s) => s.id === selectedSongId) || SONGS_LIBRARY[0],
    [selectedSongId]
  );
  const currentSection = currentSong.sections[songSectionIdx] || currentSong.sections[0];

  const todayRecommendedDay = useMemo(() => {
    const undone = CURRICULUM_90_DAYS.find((d) => !progress.dayStars[d.day]);
    return undone ? undone.day : 90;
  }, [progress.dayStars]);

  const totalStars = useMemo(() => {
    const dStars = Object.values(progress.dayStars).reduce((a, b) => a + b, 0);
    const sStars = Object.values(progress.songStars).reduce((a, b) => a + b, 0);
    return dStars + sStars;
  }, [progress.dayStars, progress.songStars]);

  const stageStats = useMemo(() => {
    return ([1, 2, 3] as const).map((st) => {
      const days = CURRICULUM_90_DAYS.filter((d) => d.stage === st);
      const done = days.filter((d) => (progress.dayStars[d.day] || 0) > 0).length;
      const stars = days.reduce((acc, d) => acc + (progress.dayStars[d.day] || 0), 0);
      return { stage: st, done, stars };
    });
  }, [progress.dayStars]);

  const flashNoteVisual = useCallback((noteId: string, status?: 'correct' | 'wrong') => {
    setActiveNotes((prev) => new Set(prev).add(noteId));
    window.setTimeout(() => {
      setActiveNotes((prev) => {
        const next = new Set(prev);
        next.delete(noteId);
        return next;
      });
    }, 220);

    if (status) {
      setFeedbackNote({ id: noteId, status });
      window.setTimeout(() => setFeedbackNote(null), 280);
    }
  }, []);

  const getRequiredSongNotes = useCallback(
    (stepIdx: number) => {
      const st = currentSong.steps[stepIdx];
      if (!st) return [];
      if (songMode === 'rh') return st.rh;
      if (songMode === 'lh') return st.lh;
      if (songMode === 'both') return [...st.lh, ...st.rh];
      return [];
    },
    [currentSong, songMode]
  );

  const handleKeyPress = useCallback(
    (noteId: string) => {
      if (!NOTE_MAP[noteId]) return;
      pianoAudio.playNote(noteId);
      flashNoteVisual(noteId);

      if (isRecording) {
        setRecordedEvents((prev) => [...prev, { noteId, timeMs: Math.round(performance.now() - recordStartTs) }]);
      }

      // 0. Practice Coach: Five-Finger Pattern + Rule of 3 (+3 BPM)
      if (mainTab === 'coach' && fiveFingerActive) {
        const target = FIVE_FINGER_SEQ[fiveFingerIdx];
        if (noteId === target) {
          flashNoteVisual(noteId, 'correct');
          if (fiveFingerIdx + 1 >= FIVE_FINGER_SEQ.length) {
            setFiveFingerIdx(0);
            const nextRuns = fiveFingerCleanRuns + 1;
            if (nextRuns >= 3) {
              setFiveFingerCleanRuns(0);
              setFiveFingerBpm((b) => Math.min(140, b + 3));
              showToastMsg(`Xuất sắc! 3 lần đúng liên tiếp — tự động tăng +3 BPM!`);
            } else {
              setFiveFingerCleanRuns(nextRuns);
              showToastMsg(`Đúng trọn vòng ${nextRuns}/3 — giữ cổ tay thả lỏng!`);
            }
          } else {
            setFiveFingerIdx((i) => i + 1);
          }
        } else {
          flashNoteVisual(noteId, 'wrong');
          setFiveFingerIdx(0);
          setFiveFingerCleanRuns(0);
        }
        return;
      }

      // 1. Curriculum 90-Day Practice
      if (mainTab === 'curriculum' && dayPracticeActive) {
        const item = currentDayLesson.items[dayStepIdx];
        if (!item) return;
        if (item.notes.includes(noteId)) {
          flashNoteVisual(noteId, 'correct');
          const nextPressed = new Set(dayPressedSet);
          nextPressed.add(noteId);
          setDayCorrect((c) => c + 1);

          if (nextPressed.size >= item.notes.length) {
            setDayPressedSet(new Set());
            if (dayStepIdx + 1 >= currentDayLesson.items.length) {
              const total = dayCorrect + 1 + dayWrong;
              const acc = total > 0 ? (dayCorrect + 1) / total : 1;
              const earnedStars = acc >= 0.9 ? 3 : acc >= 0.7 ? 2 : 1;
              setDayPracticeActive(false);
              setDayStepIdx(0);
              setProgress((prev) => ({
                ...prev,
                dayStars: {
                  ...prev.dayStars,
                  [currentDayLesson.day]: Math.max(prev.dayStars[currentDayLesson.day] || 0, earnedStars)
                }
              }));
              showToastMsg(`Hoàn thành Ngày ${currentDayLesson.day}! Đạt ${'★'.repeat(earnedStars)} (${Math.round(acc * 100)}%)`);
            } else {
              setDayStepIdx((i) => i + 1);
            }
          } else {
            setDayPressedSet(nextPressed);
          }
        } else {
          flashNoteVisual(noteId, 'wrong');
          setDayWrong((w) => w + 1);
        }
        return;
      }

      // 2. Pro Song Interactive Wait Mode
      if (mainTab === 'songs' && songRunning && songMode !== 'demo') {
        const req = getRequiredSongNotes(songStepIdx);
        if (req.includes(noteId)) {
          flashNoteVisual(noteId, 'correct');
          const nextPressed = new Set(songPressedSet);
          nextPressed.add(noteId);
          setSongCorrect((c) => c + 1);

          if (nextPressed.size >= req.length) {
            setSongPressedSet(new Set());
            let nextIdx = songStepIdx + 1;
            if (nextIdx > currentSection.endIdx) {
              const total = songCorrect + 1 + songWrong;
              const acc = total > 0 ? (songCorrect + 1) / total : 1;
              const earnedStars = acc >= 0.9 ? 3 : acc >= 0.7 ? 2 : 1;
              setProgress((prev) => ({
                ...prev,
                songStars: {
                  ...prev.songStars,
                  [currentSong.id]: Math.max(prev.songStars[currentSong.id] || 0, earnedStars)
                }
              }));
              if (songLoop) {
                nextIdx = currentSection.startIdx;
                showToastMsg(`Xong 1 vòng (${'★'.repeat(earnedStars)}) — Đang lặp lại đoạn!`);
              } else {
                setSongRunning(false);
                nextIdx = currentSection.startIdx;
                showToastMsg(`Chúc mừng! Hoàn thành "${currentSong.title}" với ${'★'.repeat(earnedStars)}!`);
              }
            }
            setSongStepIdx(nextIdx);
          } else {
            setSongPressedSet(nextPressed);
          }
        } else {
          flashNoteVisual(noteId, 'wrong');
          setSongWrong((w) => w + 1);
        }
        return;
      }

      // 3. Sight-Reading Pro (Endless & Tempo)
      if (mainTab === 'sightpro' && sightProRunning && sightProMode !== 'symbols') {
        const curItem = sightProItems[sightProIdx];
        if (!curItem) return;
        const expected = [...curItem.lhNotes, ...curItem.rhNotes];
        if (expected.includes(noteId)) {
          flashNoteVisual(noteId, 'correct');
          const nextPressed = new Set(sightProPressed);
          nextPressed.add(noteId);
          if (nextPressed.size >= expected.length) {
            setSightProPressed(new Set());
            setSightProStreak((s) => s + 1);
            if (sightProMode === 'endless') {
              if (sightProIdx + 1 >= sightProItems.length) {
                setSightProItems(generateRandomSightItems(sightProClef, 8));
                setSightProIdx(0);
                showToastMsg('Tuyệt vời! Đã sinh 8 nốt mới tiếp theo!');
              } else {
                setSightProIdx((i) => i + 1);
              }
            }
          } else {
            setSightProPressed(nextPressed);
          }
        } else {
          flashNoteVisual(noteId, 'wrong');
          setSightProStreak(0);
        }
        return;
      }

      // 4. Sandbox Ear Training
      if (mainTab === 'sandbox' && earTarget) {
        if (NOTE_MAP[noteId]?.intl === NOTE_MAP[earTarget]?.intl) {
          flashNoteVisual(noteId, 'correct');
          setEarFeedback(`Chuẩn xác! Đó là nốt ${NOTE_MAP[earTarget].vn}. Hãy bấm "Nghe nốt" để thử tiếp!`);
        }
      }
    },
    [
      mainTab, dayPracticeActive, currentDayLesson, dayStepIdx, dayPressedSet, dayCorrect, dayWrong,
      songRunning, songMode, getRequiredSongNotes, songStepIdx, songPressedSet, songCorrect, songWrong,
      currentSection, currentSong, songLoop, earTarget, flashNoteVisual, showToastMsg,
      sightProRunning, sightProMode, sightProItems, sightProIdx, sightProPressed, sightProClef,
      isRecording, recordStartTs, fiveFingerActive, fiveFingerIdx, fiveFingerCleanRuns
    ]
  );

  // Computer keyboard bindings
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat || ['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) return;
      const key = e.key.toUpperCase();
      const match = NOTES_CATALOG.find((n) => n.kbd && n.kbd.toUpperCase() === key);
      if (match) handleKeyPress(match.id);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleKeyPress]);

  // Start / Stop Song Demo or Practice
  const toggleSongRun = () => {
    if (songRunning) {
      stopSongDemo();
      return;
    }
    setSongStepIdx(currentSection.startIdx);
    setSongPressedSet(new Set());
    setSongCorrect(0);
    setSongWrong(0);
    setSongRunning(true);
    setKbRange('twohand');

    if (songMode === 'demo') {
      let idx = currentSection.startIdx;
      const playStep = () => {
        const st = currentSong.steps[idx];
        if (!st) return;
        st.lh.forEach((n) => { pianoAudio.playNote(n, 0.95, 0.34); flashNoteVisual(n); });
        st.rh.forEach((n) => { pianoAudio.playNote(n, 0.85, 0.38); flashNoteVisual(n); });
        setSongStepIdx(idx);
        idx++;
        if (idx > currentSection.endIdx) {
          if (songLoop) idx = currentSection.startIdx;
          else stopSongDemo();
        }
      };
      playStep();
      demoTimerRef.current = window.setInterval(playStep, (60 / (currentSong.bpm * songSpeed)) * 1000);
    } else {
      showToastMsg(`Chế độ chờ bấm đúng (${songMode.toUpperCase()}): Hãy bấm phím đang sáng!`);
    }
  };

  // Compute Keyboard Highlights & Active Fingers for HandPostureGuide
  const { rhNotes, lhNotes, rhFingers, lhFingers, activeRhF, activeLhF, postureNote } = useMemo(() => {
    const rhN = new Set<string>();
    const lhN = new Set<string>();
    const rhF: Record<string, number> = {};
    const lhF: Record<string, number> = {};
    let aRh: number | undefined;
    let aLh: number | undefined;
    let pNote = 'Cong nhẹ các đốt ngón tay, thả lỏng cổ tay và vai khi chạm phím.';

    if (mainTab === 'curriculum') {
      pNote = currentDayLesson.postureNote;
      const item = currentDayLesson.items[dayStepIdx];
      if (item && (!dayPracticeActive || dayShowNames)) {
        item.notes.forEach((n) => {
          if (NOTE_MAP[n]?.clef === 'bass' || item.hand === 'LH') {
            lhN.add(n);
            if (item.lhFinger) { lhF[n] = item.lhFinger; aLh = item.lhFinger; }
          } else {
            rhN.add(n);
            if (item.rhFinger) { rhF[n] = item.rhFinger; aRh = item.rhFinger; }
          }
        });
      }
    } else if (mainTab === 'songs') {
      const st = currentSong.steps[songStepIdx] || currentSong.steps[currentSection.startIdx];
      pNote = st?.tip || currentSong.summary;
      if (st) {
        if (songMode !== 'lh') {
          st.rh.forEach((n) => { rhN.add(n); if (st.rhF) { rhF[n] = st.rhF; aRh = st.rhF; } });
        }
        if (songMode !== 'rh') {
          st.lh.forEach((n) => { lhN.add(n); if (st.lhF) { lhF[n] = st.lhF; aLh = st.lhF; } });
        }
      }
    } else {
      harmonyRh.forEach((n, idx) => {
        rhN.add(n);
        const f = harmonyRh.length === 4 ? [1, 2, 3, 5][idx] : [1, 3, 5][idx];
        if (f) rhF[n] = f;
        if (idx === 0) aRh = f;
      });
      harmonyLh.forEach((n) => {
        lhN.add(n);
        lhF[n] = 5;
        aLh = 5;
      });
    }
    return { rhNotes: rhN, lhNotes: lhN, rhFingers: rhF, lhFingers: lhF, activeRhF: aRh, activeLhF: aLh, postureNote: pNote };
  }, [mainTab, currentDayLesson, dayStepIdx, dayPracticeActive, dayShowNames, currentSong, songStepIdx, currentSection, songMode, harmonyRh, harmonyLh]);

  // Build Staff items for Curriculum or Song
  const curriculumStaffItems: StaffRenderItem[] = useMemo(
    () =>
      currentDayLesson.items.map((it, idx) => ({
        rhNotes: it.notes.filter((n) => NOTE_MAP[n]?.clef !== 'bass' && it.hand !== 'LH'),
        lhNotes: it.notes.filter((n) => NOTE_MAP[n]?.clef === 'bass' || it.hand === 'LH'),
        dur: it.dur,
        rhFinger: it.rhFinger,
        lhFinger: it.lhFinger,
        pedal: currentDayLesson.stage >= 2 && idx % 4 === 0,
        label: it.label || it.notes.map((id) => NOTE_MAP[id]?.vn || id).join('+')
      })),
    [currentDayLesson]
  );

  const songStaffItems: StaffRenderItem[] = useMemo(
    () =>
      currentSong.steps.slice(currentSection.startIdx, currentSection.endIdx + 1).map((st, idx) => ({
        rhNotes: st.rh,
        lhNotes: st.lh,
        chord: st.chord,
        rhFinger: st.rhF,
        lhFinger: st.lhF,
        pedal: idx % 4 === 0 && st.lh.length > 0,
        label: st.lyric
      })),
    [currentSong, currentSection]
  );

  const filteredSongs = useMemo(
    () =>
      songFilter === 'all'
        ? SONGS_LIBRARY
        : songFilter === 'album25'
          ? SONGS_LIBRARY.filter((s) => s.id.startsWith('album25-'))
          : SONGS_LIBRARY.filter((s) => s.category === songFilter),
    [songFilter]
  );

  const formatTimer = (sec: number) =>
    `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;

  // Stop mic on unmount
  useEffect(() => () => { micListenerRef.current?.stop(); }, []);

  // Toggle Real Acoustic Piano Microphone Listener
  const toggleMicListener = async () => {
    if (micActive) {
      micListenerRef.current?.stop();
      setMicActive(false);
      setMicLiveNote(null);
      setMicLevel(0);
      setMuted(false);
      pianoAudio.muted = false;
      showToastMsg('Đã tắt Micro nghe đàn thật — bật lại âm thanh đàn ảo.');
      return;
    }
    if (!navigator.mediaDevices?.getUserMedia) {
      showToastMsg('Trình duyệt này chưa hỗ trợ Micro. Hãy dùng Chrome/Edge/Safari trên HTTPS.');
      return;
    }
    try {
      if (!micListenerRef.current) micListenerRef.current = new MicPitchListener();
      // Auto-mute virtual piano to prevent acoustic feedback loop
      setMuted(true);
      pianoAudio.muted = true;
      await micListenerRef.current.start(
        (noteId) => handleKeyPress(noteId),
        (liveNote, lvl) => {
          setMicLiveNote(liveNote);
          setMicLevel(lvl);
        }
      );
      setMicActive(true);
      showToastMsg('🎙️ Đã bật Micro Nghe Đàn Thật! Hãy đàn trên Piano cơ/Organ của bạn.');
    } catch {
      setMuted(false);
      pianoAudio.muted = false;
      showToastMsg('Không thể truy cập Micro. Vui lòng cho phép quyền Micro trên trình duyệt!');
    }
  };

  // Connect Real Digital Piano via Web MIDI USB
  const connectWebMidi = async () => {
    const nav = navigator as unknown as { requestMIDIAccess?: () => Promise<{ inputs: Map<string, { name?: string; onmidimessage: ((e: { data: Uint8Array }) => void) | null }> }> };
    if (!nav.requestMIDIAccess) {
      showToastMsg('Trình duyệt này chưa hỗ trợ Web MIDI. Hãy dùng Chrome/Edge để cắm đàn Piano điện qua USB.');
      return;
    }
    try {
      const access = await nav.requestMIDIAccess();
      const inputs = Array.from(access.inputs.values());
      if (inputs.length === 0) {
        showToastMsg('Chưa phát hiện đàn MIDI nào. Hãy cắm dây USB từ đàn Piano điện vào máy rồi bấm lại!');
        return;
      }
      const names = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
      inputs.forEach((input) => {
        setMidiDevice(input.name || 'MIDI Piano');
        input.onmidimessage = (msg) => {
          const [status, data1, data2] = msg.data;
          const cmd = status & 0xf0;
          // Sustain Pedal CC 64
          if (cmd === 0xb0 && data1 === 64) {
            const on = data2 >= 64;
            setSustain(on);
            pianoAudio.sustain = on;
            return;
          }
          // Note On
          if (cmd === 0x90 && data2 > 0) {
            const oct = Math.floor(data1 / 12) - 1;
            const noteId = `${names[data1 % 12]}${oct}`;
            if (NOTE_MAP[noteId]) handleKeyPress(noteId);
            else pianoAudio.playFreq(440 * Math.pow(2, (data1 - 69) / 12), 1.4, Math.min(0.95, data2 / 127));
          }
        };
      });
      showToastMsg(`Đã kết nối đàn Piano điện: ${inputs[0].name || 'MIDI Piano'}!`);
    } catch {
      showToastMsg('Không thể truy cập cổng MIDI trên trình duyệt này.');
    }
  };

  return (
    <div
      className={`min-h-screen pb-16 transition-colors ${
        darkStudio ? 'bg-[#141210] text-[#F5EFE6]' : 'bg-[#FAF7F0] text-[#2C221E]'
      }`}
      style={darkStudio ? undefined : { backgroundImage: 'radial-gradient(#DFD5C5 1.1px, transparent 1.1px)', backgroundSize: '20px 20px' }}
    >
      {/* Top Header (Hidden in Focus Mode) */}
      {!focusMode && (
      <header className={`sticky top-0 z-30 backdrop-blur border-b ${darkStudio ? 'bg-[#141210]/95 border-[#2E2925]' : 'bg-[#FAF7F0]/95 border-[#E8DFD1]'}`}>
        <div className="max-w-6xl mx-auto px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#2C221E] text-[#FBD77C] flex items-center justify-center shadow-sm">
              <Music className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-extrabold leading-tight">Học Viện Piano 90 Ngày</h1>
              <p className={`text-[11px] hidden sm:block ${darkStudio ? 'text-[#A89F96]' : 'text-[#6B5B53]'}`}>
                Adult Studio Pro • Grand Piano thật • Đọc nhạc & Đệm hát 2 tay
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={toggleMicListener}
              className={`px-2.5 py-1.5 rounded-lg border text-xs font-bold flex items-center gap-1 transition ${
                micActive ? 'bg-rose-600 text-white border-rose-600 shadow-sm' : 'bg-white text-[#2C221E] border-[#E8DFD1] hover:bg-rose-50'
              }`}
              title="Bật Micro lắng nghe đàn Piano cơ / Organ thật không cần dây USB"
            >
              {micActive ? <Mic className="w-3.5 h-3.5 animate-pulse" /> : <MicOff className="w-3.5 h-3.5 text-rose-600" />}
              <span className="hidden sm:inline">
                {micActive ? (micLiveNote ? `Nghe: ${NOTE_MAP[micLiveNote]?.vn} (${micLiveNote})` : 'Đang nghe đàn...') : 'Nghe Đàn Thật'}
              </span>
              {micActive && (
                <span className="w-8 h-1.5 rounded-full bg-white/30 overflow-hidden hidden md:inline-block">
                  <span className="block h-full bg-[#FBD77C] transition-all duration-75" style={{ width: `${micLevel}%` }} />
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={connectWebMidi}
              className={`px-2.5 py-1.5 rounded-lg border text-xs font-bold flex items-center gap-1 transition ${
                midiDevice ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-[#2C221E] border-[#E8DFD1] hover:bg-amber-50'
              }`}
              title="Kết nối đàn Piano điện qua cổng USB MIDI"
            >
              <Usb className="w-3.5 h-3.5" />
              <span className="hidden md:inline">{midiDevice ? 'MIDI ✓' : 'Đàn MIDI'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                const next = !darkStudio;
                setDarkStudio(next);
                localStorage.setItem('piano_dark_studio', next ? '1' : '0');
              }}
              className="p-1.5 rounded-lg bg-white text-[#2C221E] border border-[#E8DFD1] hover:bg-amber-50"
              title={darkStudio ? 'Chuyển sang giao diện Warm Ivory' : 'Chuyển sang giao diện Dark Concert Hall'}
            >
              {darkStudio ? <Sun className="w-4 h-4 text-amber-500" /> : <Moon className="w-4 h-4 text-[#2C221E]" />}
            </button>
            <button
              type="button"
              onClick={() => setFocusMode(true)}
              className="px-2.5 py-1.5 rounded-lg bg-[#2C221E] text-[#FBD77C] text-xs font-bold flex items-center gap-1 hover:bg-[#3F312B]"
              title="Focus Mode — Tối ưu khi đặt iPad/Laptop lên giá đàn Piano thật"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">Giá Đàn</span>
            </button>
            <div className="px-2.5 py-1 rounded-lg bg-orange-50 border border-orange-200 text-xs font-bold text-orange-800 flex items-center gap-1" title="Chuỗi ngày luyện tập">
              <Flame className="w-3.5 h-3.5 text-orange-600" /> {progress.streakDays} ngày
            </div>
            <div className="px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-300 text-xs font-bold text-amber-900 flex items-center gap-1" title="Tổng số sao đạt được">
              <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" /> {totalStars} ★
            </div>
            <div className="hidden xl:flex px-2.5 py-1 rounded-lg bg-white border border-[#E8DFD1] text-xs font-bold text-[#2C221E] items-center gap-1">
              ⏱ {formatTimer(progress.practiceSecondsToday)}
            </div>
            <button
              type="button"
              onClick={() => {
                const next = tone === 'warm' ? 'bright' : 'warm';
                setTone(next);
                pianoAudio.tone = next;
                pianoAudio.playNote('C4', 0.6);
              }}
              className="px-2.5 py-1.5 rounded-lg bg-white text-[#2C221E] border border-[#E8DFD1] text-xs font-semibold hover:bg-[#FFF9EB] flex items-center gap-1"
            >
              <Sliders className="w-3.5 h-3.5 text-[#C95D28]" />
              <span className="hidden xl:inline">{tone === 'warm' ? 'Grand Ấm' : 'Grand Sáng'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                const next = !muted;
                setMuted(next);
                pianoAudio.muted = next;
              }}
              className="p-1.5 rounded-lg bg-white border border-[#E8DFD1] hover:bg-[#FFF9EB]"
              title="Bật/Tắt âm thanh"
            >
              {muted ? <VolumeX className="w-4 h-4 text-rose-600" /> : <Volume2 className="w-4 h-4 text-[#C95D28]" />}
            </button>
          </div>
        </div>
      </header>
      )}

      {focusMode && (
        <button
          type="button"
          onClick={() => setFocusMode(false)}
          className="fixed top-3 right-3 z-50 px-3 py-1.5 rounded-xl bg-[#2C221E] text-[#FBD77C] border border-[#FBD77C]/30 text-xs font-bold flex items-center gap-1.5 shadow-lg"
        >
          <Minimize2 className="w-3.5 h-3.5" /> Thoát Focus Mode
        </button>
      )}

      <main className="max-w-6xl mx-auto px-4 pt-4 space-y-4">
        {/* Today's Lesson Hero Strip (Hidden in Focus Mode) */}
        {!focusMode && (
        <section className="bg-[#2C221E] text-[#FAF7F0] rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-md">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#FBD77C]/15 text-[#FBD77C] flex items-center justify-center shrink-0">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#FBD77C]">
                Bài học hôm nay • Ngày {todayRecommendedDay}/90
              </div>
              <div className="text-sm sm:text-base font-bold">
                {CURRICULUM_90_DAYS[todayRecommendedDay - 1].title}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              const target = CURRICULUM_90_DAYS[todayRecommendedDay - 1];
              setMainTab('curriculum');
              setSelectedStage(target.stage);
              setSelectedDay(target.day);
              setDayStepIdx(0);
              setDayPracticeActive(false);
            }}
            className="px-4 py-2 rounded-xl bg-[#FBD77C] hover:bg-[#F5C651] text-[#2C221E] text-xs font-extrabold shrink-0 transition"
          >
            Học ngay Ngày {todayRecommendedDay} →
          </button>
        </section>
        )}

        {/* Main 6-Tab Navigation (Hidden in Focus Mode) */}
        {!focusMode && (
        <nav className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 text-[#2C221E]">
          <button
            type="button"
            onClick={() => { stopSongDemo(); setDayPracticeActive(false); setMainTab('coach'); }}
            className={`py-2.5 px-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition ${
              mainTab === 'coach' ? 'bg-emerald-700 text-white border-emerald-700 shadow-sm' : 'bg-white border-[#E8DFD1] hover:bg-[#FFF9EB]'
            }`}
          >
            <Flame className="w-4 h-4" /> Buổi Tập 12 Tuần
          </button>
          <button
            type="button"
            onClick={() => { stopSongDemo(); setMainTab('curriculum'); }}
            className={`py-2.5 px-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition ${
              mainTab === 'curriculum' ? 'bg-[#2C221E] text-[#FBD77C] border-[#2C221E] shadow-sm' : 'bg-white border-[#E8DFD1] hover:bg-[#FFF9EB]'
            }`}
          >
            <CalendarDays className="w-4 h-4" /> Lộ Trình 90 Ngày
          </button>
          <button
            type="button"
            onClick={() => { stopSongDemo(); setDayPracticeActive(false); setMainTab('songs'); }}
            className={`py-2.5 px-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition ${
              mainTab === 'songs' ? 'bg-[#C95D28] text-white border-[#C95D28] shadow-sm' : 'bg-white border-[#E8DFD1] hover:bg-[#FFF9EB]'
            }`}
          >
            <BookOpen className="w-4 h-4" /> {SONGS_LIBRARY.length} Bài Hát Pro
          </button>
          <button
            type="button"
            onClick={() => { stopSongDemo(); setDayPracticeActive(false); setMainTab('sightpro'); }}
            className={`py-2.5 px-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition ${
              mainTab === 'sightpro' ? 'bg-sky-700 text-white border-sky-700 shadow-sm' : 'bg-white border-[#E8DFD1] hover:bg-[#FFF9EB]'
            }`}
          >
            <Sparkles className="w-4 h-4" /> Thị Tấu Nhạc Viện
          </button>
          <button
            type="button"
            onClick={() => { stopSongDemo(); setDayPracticeActive(false); setMainTab('leadsheet'); }}
            className={`py-2.5 px-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition ${
              mainTab === 'leadsheet' ? 'bg-amber-700 text-white border-amber-700 shadow-sm' : 'bg-white border-[#E8DFD1] hover:bg-[#FFF9EB]'
            }`}
          >
            <FileText className="w-4 h-4" /> Đệm Hát Lead Sheet
          </button>
          <button
            type="button"
            onClick={() => { stopSongDemo(); setDayPracticeActive(false); setMainTab('sandbox'); }}
            className={`py-2.5 px-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition ${
              mainTab === 'sandbox' ? 'bg-violet-700 text-white border-violet-700 shadow-sm' : 'bg-white border-[#E8DFD1] hover:bg-[#FFF9EB]'
            }`}
          >
            <Layers className="w-4 h-4" /> Hòa Âm & Tai
          </button>
        </nav>
        )}

        {/* TAB 0: GUIDED PRACTICE COACH & 12-WEEK / 12-MONTH SYSTEM */}
        {mainTab === 'coach' && (
          <PracticeCoachTab
            progress={progress}
            onJumpTab={(t) => setMainTab(t)}
            isRecording={isRecording}
            recordedCount={recordedEvents.length}
            onToggleRecord={() => {
              if (!isRecording) {
                setRecordedEvents([]);
                setRecordStartTs(performance.now());
                setIsRecording(true);
                showToastMsg('Bắt đầu ghi âm! Hãy đàn trên phím bên dưới rồi bấm Dừng.');
              } else {
                setIsRecording(false);
                showToastMsg(`Đã lưu ${recordedEvents.length} nốt — bấm "Nghe lại" để tự kiểm tra!`);
              }
            }}
            onPlaybackRecord={() => {
              recordedEvents.forEach((ev) => {
                window.setTimeout(() => {
                  pianoAudio.playNote(ev.noteId, 0.85, 0.42);
                  flashNoteVisual(ev.noteId);
                }, ev.timeMs);
              });
            }}
            fiveFingerActive={fiveFingerActive}
            fiveFingerIdx={fiveFingerIdx}
            fiveFingerCleanRuns={fiveFingerCleanRuns}
            fiveFingerBpm={fiveFingerBpm}
            onToggleFiveFinger={() => {
              setFiveFingerActive((v) => !v);
              setFiveFingerIdx(0);
              setFiveFingerCleanRuns(0);
            }}
            onChangeFiveFingerBpm={setFiveFingerBpm}
          />
        )}

        {/* TAB 1: 90-DAY CURRICULUM (3 STAGES) */}
        {mainTab === 'curriculum' && (
          <section className="bg-white rounded-2xl border border-[#E8DFD1] p-4 sm:p-5 shadow-sm space-y-4">
            {/* 3 Stage Cards */}
            <div className="grid md:grid-cols-3 gap-2.5">
              {STAGES.map((st, idx) => {
                const stat = stageStats[idx];
                const isSel = selectedStage === st.id;
                return (
                  <div
                    key={st.id}
                    onClick={() => {
                      setSelectedStage(st.id);
                      const firstDayOfStage = st.id === 1 ? 1 : st.id === 2 ? 31 : 61;
                      setSelectedDay(firstDayOfStage);
                      setDayStepIdx(0);
                      setDayPracticeActive(false);
                    }}
                    className={`cursor-pointer rounded-xl border p-3.5 transition space-y-2 ${
                      isSel ? 'ring-2 ring-[#2C221E] bg-[#FAF7F0] border-[#2C221E]' : 'bg-white border-[#E8DFD1] hover:bg-[#FAF7F0]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${st.badgeClass}`}>{st.daysRange}</span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setCertStage(st.id);
                        }}
                        className="text-[11px] font-bold text-[#C95D28] hover:underline flex items-center gap-1"
                      >
                        <Award className="w-3.5 h-3.5" /> Chứng chỉ
                      </button>
                    </div>
                    <div className="font-bold text-sm text-[#2C221E]">{st.name}</div>
                    <p className="text-[11px] text-[#6B5B53] line-clamp-2">{st.subtitle}</p>
                    <div className="flex items-center justify-between text-[11px] font-bold pt-1">
                      <span>Tiến độ: {stat.done}/30 ngày</span>
                      <span className="text-amber-600">{stat.stars}/90 ★</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* 30-Day Grid for Selected Stage */}
            <div className="grid grid-cols-6 sm:grid-cols-10 gap-1.5">
              {CURRICULUM_90_DAYS.filter((d) => d.stage === selectedStage).map((d) => {
                const stars = progress.dayStars[d.day] || 0;
                const isSel = selectedDay === d.day;
                return (
                  <button
                    key={d.day}
                    type="button"
                    onClick={() => {
                      setSelectedDay(d.day);
                      setDayStepIdx(0);
                      setDayPracticeActive(false);
                      setDayPressedSet(new Set());
                    }}
                    className={`py-1.5 px-1 rounded-xl border text-center transition ${
                      isSel
                        ? 'bg-[#2C221E] text-[#FBD77C] border-[#2C221E] shadow-sm'
                        : stars > 0
                          ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                          : 'bg-[#FAF7F0] border-[#E8DFD1] hover:bg-[#FEF3C7]'
                    }`}
                  >
                    <div className="text-[11px] font-extrabold">N{d.day}</div>
                    <div className="text-[9px] text-amber-500 leading-none mt-0.5">
                      {stars > 0 ? '★'.repeat(stars) : '···'}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Day Lesson Workspace */}
            <div className="bg-[#FAF7F0] rounded-xl border border-[#E8DFD1] p-4 space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="max-w-2xl">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded bg-[#2C221E] text-[#FBD77C] text-[11px] font-bold">
                      Chặng {currentDayLesson.stage} • Ngày {currentDayLesson.day}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-900 text-[11px] font-bold">
                      {currentDayLesson.method}
                    </span>
                    <span className="text-xs font-semibold text-[#6B5B53]">{currentDayLesson.bpm} BPM</span>
                  </div>
                  <h2 className="text-base sm:text-lg font-extrabold mt-1">{currentDayLesson.title}</h2>
                  <p className="text-xs text-[#4A3B34] mt-0.5">{currentDayLesson.theory}</p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setDayShowNames((v) => !v)}
                    className="px-3 py-1.5 rounded-xl text-xs font-bold bg-white border border-[#E8DFD1] hover:bg-[#FEF3C7]"
                  >
                    {dayShowNames ? 'Tên nốt: Hiện' : 'Tên nốt: Ẩn'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const next = !dayPracticeActive;
                      setDayPracticeActive(next);
                      setDayStepIdx(0);
                      setDayPressedSet(new Set());
                      setDayCorrect(0);
                      setDayWrong(0);
                      if (next) {
                        setDayShowNames(false);
                        showToastMsg(`Bắt đầu Ngày ${currentDayLesson.day}: Hãy nhìn khuông nhạc và bấm đúng phím!`);
                      }
                    }}
                    className={`px-4 py-1.5 rounded-xl text-xs font-bold text-white shadow-sm ${
                      dayPracticeActive ? 'bg-[#2C221E]' : 'bg-sky-600 hover:bg-sky-700'
                    }`}
                  >
                    {dayPracticeActive ? '■ Dừng tập' : '🎯 Tập & Chấm 3 Sao'}
                  </button>
                </div>
              </div>

              <GrandStaffSvg
                clefMode={currentDayLesson.clefMode}
                items={curriculumStaffItems}
                activeIndex={dayStepIdx}
                showLabels={dayShowNames}
              />

              <HandPostureGuide
                activeLhFinger={activeLhF}
                activeRhFinger={activeRhF}
                postureNote={postureNote}
              />

              {currentDayLesson.recommendedSongId && (
                <div className="flex flex-wrap items-center justify-between gap-2 bg-amber-50 border border-amber-200 rounded-xl px-3.5 py-2 text-xs">
                  <span className="font-semibold text-amber-950">
                    🎵 Bài hát áp dụng cho Ngày {currentDayLesson.day}:{' '}
                    <strong>{SONGS_LIBRARY.find((s) => s.id === currentDayLesson.recommendedSongId)?.title}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedSongId(currentDayLesson.recommendedSongId!);
                      setSongSectionIdx(0);
                      setSongStepIdx(0);
                      setMainTab('songs');
                    }}
                    className="px-3 py-1 rounded-lg bg-[#C95D28] text-white font-bold"
                  >
                    Tập bài này ngay →
                  </button>
                </div>
              )}
            </div>
          </section>
        )}

        {/* TAB 2: 20-SONG PROFESSIONAL LIBRARY */}
        {mainTab === 'songs' && (
          <section className="bg-white rounded-2xl border border-[#E8DFD1] p-4 sm:p-5 shadow-sm space-y-4">
            {/* Category Filter */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {[
                  ['all', `Tất cả (${SONGS_LIBRARY.length} bài)`],
                  ['album25', 'Album #25 (12 Tình Khúc • 36 Buổi)'],
                  ['vpop', 'Nhạc Việt / V-Pop'],
                  ['ballad', 'Ballad & Valse'],
                  ['classical', 'Cổ điển nền tảng (5)']
                ].map(([k, lbl]) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setSongFilter(k as 'all' | 'album25' | SongCategory)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                      songFilter === k ? 'bg-[#C95D28] text-white' : 'bg-[#FAF7F0] border border-[#E8DFD1] hover:bg-[#FFF7ED]'
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>

            {/* Song Selector Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2 max-h-56 overflow-y-auto pr-1">
              {filteredSongs.map((s) => {
                const isSel = s.id === currentSong.id;
                const stars = progress.songStars[s.id] || 0;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      stopSongDemo();
                      setSelectedSongId(s.id);
                      setSongSectionIdx(0);
                      setSongStepIdx(0);
                    }}
                    className={`p-3 rounded-xl border text-left transition ${
                      isSel ? 'bg-[#2C221E] text-white border-[#2C221E] shadow-md' : 'bg-[#FAF7F0] border-[#E8DFD1] hover:bg-[#FFF7ED]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className={`text-[10px] font-bold ${isSel ? 'text-[#FBD77C]' : 'text-[#C95D28]'}`}>{s.levelLabel}</span>
                      <span className="text-[10px] text-amber-400">{stars > 0 ? '★'.repeat(stars) : ''}</span>
                    </div>
                    <div className="text-xs font-bold mt-0.5 line-clamp-1">{s.title}</div>
                    <div className="text-[10px] opacity-75 mt-0.5">Nhịp {s.meter} • {s.chordsUsed.join('–')}</div>
                  </button>
                );
              })}
            </div>

            {/* Active Song Studio */}
            <div className="bg-[#FFF7ED] rounded-xl border border-[#FED7AA] p-4 space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h2 className="text-base sm:text-lg font-extrabold text-[#2C221E]">{currentSong.title}</h2>
                  <p className="text-xs text-[#7C2D12]">{currentSong.artist} • {currentSong.summary}</p>
                </div>
                <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setSongViewMode((m) => (m === 'staff' ? 'sheet' : 'staff'))}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                      songViewMode === 'sheet'
                        ? 'bg-[#2C221E] text-[#FBD77C] border-[#2C221E]'
                        : 'bg-white border-[#FED7AA] text-[#9A3412] hover:bg-amber-50'
                    }`}
                  >
                    {songViewMode === 'sheet'
                      ? '🎼 Xem Bản nhạc tương tác'
                      : currentSong.sheetImages?.length
                        ? `📄 Xem Ảnh Bản Nhạc Gốc (${currentSong.sheetImages.length} trang)`
                        : '📄 Tải Ảnh Bản Nhạc Riêng'}
                  </button>
                  {currentSong.youtubeUrl && (
                    <a
                      href={currentSong.youtubeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-3 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold flex items-center gap-1.5 shrink-0"
                    >
                      <Youtube className="w-4 h-4" /> Video mẫu
                    </a>
                  )}
                </div>
              </div>

              {/* Section + Mode + Speed Controls */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {currentSong.sections.map((sec, idx) => (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => {
                        stopSongDemo();
                        setSongSectionIdx(idx);
                        setSongStepIdx(sec.startIdx);
                      }}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                        idx === songSectionIdx ? 'bg-[#C95D28] text-white' : 'bg-white border border-[#FED7AA] text-[#9A3412]'
                      }`}
                    >
                      {sec.name}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setSongLoop((v) => !v)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold border flex items-center gap-1 ${
                      songLoop ? 'bg-emerald-100 border-emerald-400 text-emerald-900' : 'bg-white border-[#FED7AA]'
                    }`}
                  >
                    <RotateCcw className="w-3 h-3" /> Lặp: {songLoop ? 'Bật' : 'Tắt'}
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {([
                    ['demo', 'Nghe mẫu'],
                    ['rh', 'Chỉ Tay Phải'],
                    ['lh', 'Chỉ Tay Trái'],
                    ['both', 'Ghép 2 Tay']
                  ] as const).map(([m, lbl]) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => { stopSongDemo(); setSongMode(m); }}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-bold ${
                        songMode === m ? 'bg-[#2C221E] text-[#FBD77C]' : 'bg-white border border-[#FED7AA]'
                      }`}
                    >
                      {lbl}
                    </button>
                  ))}
                  <select
                    value={songSpeed}
                    onChange={(e) => setSongSpeed(parseFloat(e.target.value))}
                    className="bg-white border border-[#FED7AA] rounded-lg px-2 py-1.5 text-xs font-bold"
                  >
                    <option value={0.6}>60%</option>
                    <option value={0.85}>85%</option>
                    <option value={1}>100%</option>
                  </select>
                  <button
                    type="button"
                    onClick={toggleSongRun}
                    className={`px-4 py-1.5 rounded-xl text-xs font-bold text-white flex items-center gap-1 shadow-sm ${
                      songRunning ? 'bg-[#2C221E]' : 'bg-[#C95D28] hover:bg-[#B24E1E]'
                    }`}
                  >
                    {songRunning ? <><Square className="w-3.5 h-3.5" /> Dừng</> : <><Play className="w-3.5 h-3.5" /> Bắt đầu</>}
                  </button>
                </div>
              </div>

              {songViewMode === 'sheet' ? (
                <SheetImageViewer title={currentSong.title} defaultImages={currentSong.sheetImages} />
              ) : (
                <GrandStaffSvg
                  clefMode="grand"
                  meter={currentSong.meter}
                  items={songStaffItems}
                  activeIndex={songStepIdx - currentSection.startIdx}
                  showLabels
                  showFingers
                />
              )}

              <HandPostureGuide
                activeLhFinger={activeLhF}
                activeRhFinger={activeRhF}
                postureNote={postureNote}
              />
            </div>
          </section>
        )}

        {/* TAB 3: SIGHT-READING PRO (THỊ TẤU NHẠC VIỆN) */}
        {mainTab === 'sightpro' && (
          <SightReadingProTab
            mode={sightProMode}
            onChangeMode={(m) => { stopSongDemo(); setSightProMode(m); setSightProIdx(0); }}
            clef={sightProClef}
            onChangeClef={(c) => {
              stopSongDemo();
              setSightProClef(c);
              setSightProItems(generateRandomSightItems(c, 8));
              setSightProIdx(0);
              if (c !== 'treble') setKbRange('twohand');
            }}
            meter={sightProMeter}
            onChangeMeter={(m) => setSightProMeter(m)}
            items={sightProItems}
            activeIdx={sightProIdx}
            streak={sightProStreak}
            running={sightProRunning}
            bpm={sightProBpm}
            onChangeBpm={setSightProBpm}
            onRegenerate={() => {
              stopSongDemo();
              setSightProItems(generateRandomSightItems(sightProClef, 8));
              setSightProIdx(0);
            }}
            onToggleRun={() => {
              if (sightProRunning) {
                stopSongDemo();
                return;
              }
              setSightProIdx(0);
              setSightProPressed(new Set());
              setSightProRunning(true);
              if (sightProMode === 'tempo') {
                let idx = 0;
                pianoAudio.playClick(true);
                sightTempoTimerRef.current = window.setInterval(() => {
                  idx++;
                  if (idx >= sightProItems.length) {
                    idx = 0;
                    setSightProItems(generateRandomSightItems(sightProClef, 8));
                  }
                  pianoAudio.playClick(idx % parseInt(sightProMeter, 10) === 0);
                  setSightProIdx(idx);
                }, (60 / sightProBpm) * 1000);
              }
            }}
          />
        )}

        {/* TAB 4: LEAD SHEET PRO (ĐỆM HÁT ĐỔI TÔNG NAM/NỮ) */}
        {mainTab === 'leadsheet' && (
          <LeadSheetStudioTab
            onHighlightKeys={(rh, lh, label) => {
              setHarmonyRh(rh);
              setHarmonyLh(lh);
              if (label) showToastMsg(label);
            }}
          />
        )}

        {/* TAB 5: HARMONY STUDIO (CIRCLE OF FIFTHS + 12x15 CHORDS + 1-3-5 + EAR) */}
        {mainTab === 'sandbox' && (
          <HarmonyStudioTab
            onHighlightKeys={(rh, lh, label) => {
              setHarmonyRh(rh);
              setHarmonyLh(lh);
              if (label) showToastMsg(label);
            }}
            earTarget={earTarget}
            earFeedback={earFeedback}
            onNewEarNote={() => {
              const pool = ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4'];
              const next = pool[Math.floor(Math.random() * pool.length)];
              setEarTarget(next);
              pianoAudio.playNote(next, 1.1, 0.45);
              setEarFeedback('Hãy bấm lại đúng phím bạn vừa nghe trên đàn bên dưới!');
            }}
            onReplayEarNote={() => pianoAudio.playNote(earTarget, 1.1, 0.45)}
          />
        )}

        {/* SHARED 2-HAND INTERACTIVE PIANO KEYBOARD */}
        <section className="bg-white text-[#2C221E] rounded-2xl border border-[#E8DFD1] p-4 shadow-sm space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-bold">
              <span>🎹 Bàn phím 2 tay</span>
              <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">Xanh: Tay trái (Z–M)</span>
              <span className="px-2 py-0.5 rounded bg-amber-50 text-[#C95D28] border border-amber-200">Cam: Tay phải (A–;)</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setLabelMode((m) => (m === 'vn' ? 'intl' : m === 'intl' ? 'none' : 'vn'))}
                className="px-2.5 py-1 rounded-lg bg-[#FAF7F0] border border-[#E8DFD1] text-xs font-semibold"
              >
                Nhãn: {labelMode === 'vn' ? 'Đô Rê Mi' : labelMode === 'intl' ? 'C D E' : 'Ẩn'}
              </button>
              <button
                type="button"
                onClick={() => setShowKbdHints((v) => !v)}
                className="px-2.5 py-1 rounded-lg bg-[#FAF7F0] border border-[#E8DFD1] text-xs font-semibold"
              >
                Phím PC: {showKbdHints ? 'Hiện' : 'Ẩn'}
              </button>
              <button
                type="button"
                onClick={() => {
                  const next = !sustain;
                  setSustain(next);
                  pianoAudio.sustain = next;
                }}
                className={`px-2.5 py-1 rounded-lg border text-xs font-semibold ${
                  sustain ? 'bg-amber-100 border-amber-400 text-amber-900' : 'bg-[#FAF7F0] border-[#E8DFD1]'
                }`}
              >
                Pedal ngân: {sustain ? 'Bật ✓' : 'Tắt'}
              </button>
              <button
                type="button"
                onClick={() => setKbRange((r) => (r === 'twohand' ? '10' : r === '10' ? '15' : 'twohand'))}
                className="px-2.5 py-1 rounded-lg bg-sky-50 border border-sky-300 text-sky-900 text-xs font-bold"
              >
                {kbRange === 'twohand' ? '2 Tay (C3–C6)' : kbRange === '15' ? '15 phím (C4–C6)' : '10 phím (C4–E5)'}
              </button>
            </div>
          </div>

          <PianoKeyboard
            range={kbRange}
            labelMode={labelMode}
            showKbdHints={showKbdHints}
            rhNotes={rhNotes}
            lhNotes={lhNotes}
            rhFingers={rhFingers}
            lhFingers={lhFingers}
            activeNotes={activeNotes}
            feedbackNote={feedbackNote}
            onKeyPress={handleKeyPress}
          />
        </section>
      </main>

      {/* Stage Certificate Modal */}
      {certStage && (
        <CertificateModal
          stageId={certStage}
          studentName={progress.studentName}
          completedDays={stageStats[certStage - 1].done}
          totalStars={stageStats[certStage - 1].stars}
          onChangeName={(name) => setProgress((prev) => ({ ...prev, studentName: name }))}
          onClose={() => setCertStage(null)}
        />
      )}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#2C221E] text-[#FAF7F0] text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl shadow-xl">
          {toast}
        </div>
      )}
    </div>
  );
};
