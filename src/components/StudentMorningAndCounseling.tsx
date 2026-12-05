import { useEffect, useState, type FormEvent } from 'react';
import {
  Calendar,
  Check,
  CheckCircle2,
  HeartHandshake,
  Lock,
  MessageCircleHeart,
  Plus,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import {
  ADDABLE_MOOD_PRESETS,
  COUNSELING_PREFERRED_TIMES,
  COUNSELING_TOPICS,
  MOOD_OPTIONS,
  formatCounselingTargetLabel,
  formatCounselingTopicLabel,
  getDailyTeacherGreeting,
} from '../data/classroomData';
import type {
  AddableMoodPreset,
  CounselingRequest,
  CounselingTarget,
  CounselingTopic,
  MoodId,
  MoodOption,
  MoodPresetCategory,
  MorningGreeting,
  Student,
} from '../types/classroom';
import {
  formatKoreanDate,
  getNearestWeekdayIsoDate,
  getTodayIsoDate,
  getUpcomingWeekdays,
  isWeekdayIsoDate,
} from '../utils/dateUtils';
import { loadDrafts, saveDrafts, type StudentFormDraft } from '../utils/storage';
import { CharacterAvatar } from './CharacterAvatar';

interface StudentMorningAndCounselingProps {
  student: Student;
  activeDate: string;
  morningGreetings: MorningGreeting[];
  counselingRequests: CounselingRequest[];
  onSubmitMorningGreeting: (
    studentId: string,
    moods: MoodOption[],
    reason: string,
    messageToTeacher: string
  ) => void;
  onSubmitCounseling: (
    studentId: string,
    target: CounselingTarget,
    topic: CounselingTopic,
    customTopic: string,
    preferredTime: string,
    scheduledDate: string,
    message: string
  ) => void;
}

const MAX_MOOD_SELECTION = 6;

const PRESET_CATEGORIES: MoodPresetCategory[] = [
  '기쁨·신남',
  '차분·궁금',
  '피곤·몸 상태',
  '서운·긴장',
];

const DEFAULT_STUDENT_DRAFT: StudentFormDraft = {
  selectedMoodId: null,
  selectedMoodIds: [],
  moodReason: '',
  messageToTeacher: '',
  counselingTarget: 'teacher',
  topic: '마음·감정',
  customTopic: '',
  preferredTime: '쉬는시간',
  counselingMessage: '',
};

export function StudentMorningAndCounseling({
  student,
  activeDate,
  morningGreetings,
  counselingRequests,
  onSubmitMorningGreeting,
  onSubmitCounseling,
}: StudentMorningAndCounselingProps) {
  const initialStored = loadDrafts();
  const initialDraft = initialStored.studentForms[student.id] ?? DEFAULT_STUDENT_DRAFT;
  const initialCustomMoods = initialStored.customMoodsByStudent[student.id] ?? [];
  const initialMoodIds: MoodId[] =
    Array.isArray(initialDraft.selectedMoodIds) && initialDraft.selectedMoodIds.length > 0
      ? initialDraft.selectedMoodIds.slice(0, MAX_MOOD_SELECTION)
      : initialDraft.selectedMoodId
      ? [initialDraft.selectedMoodId]
      : [];

  const [customMoods, setCustomMoods] = useState<MoodOption[]>(initialCustomMoods);
  const [isMoodAdderOpen, setIsMoodAdderOpen] = useState<boolean>(false);
  const [selectedPresetCategory, setSelectedPresetCategory] =
    useState<MoodPresetCategory>('기쁨·신남');
  const [chosenPreset, setChosenPreset] = useState<AddableMoodPreset>(ADDABLE_MOOD_PRESETS[0]);
  const [customMoodLabel, setCustomMoodLabel] = useState<string>(ADDABLE_MOOD_PRESETS[0].label);
  const [customMoodError, setCustomMoodError] = useState<string>('');

  const [selectedMoodIds, setSelectedMoodIds] = useState<MoodId[]>(initialMoodIds);
  const [moodReason, setMoodReason] = useState(initialDraft.moodReason);
  const [messageToTeacher, setMessageToTeacher] = useState(initialDraft.messageToTeacher);
  const [greetingError, setGreetingError] = useState('');

  const [counselingTarget, setCounselingTarget] = useState<CounselingTarget>(
    initialDraft.counselingTarget === 'wee' ? 'wee' : 'teacher'
  );
  const [topic, setTopic] = useState<CounselingTopic>(
    COUNSELING_TOPICS.includes(initialDraft.topic) ? initialDraft.topic : '마음·감정'
  );
  const [customTopic, setCustomTopic] = useState<string>(initialDraft.customTopic ?? '');
  const [preferredTime, setPreferredTime] = useState<string>(initialDraft.preferredTime);
  const defaultWeekday = getNearestWeekdayIsoDate(activeDate);
  const [scheduledDate, setScheduledDate] = useState<string>(
    initialDraft.scheduledDate && isWeekdayIsoDate(initialDraft.scheduledDate)
      ? initialDraft.scheduledDate
      : defaultWeekday
  );
  const [dateNotice, setDateNotice] = useState<string>('');
  const [counselingMessage, setCounselingMessage] = useState(initialDraft.counselingMessage);
  const [counselingError, setCounselingError] = useState('');

  const upcomingWeekdays = getUpcomingWeekdays(
    activeDate >= getTodayIsoDate() ? activeDate : getTodayIsoDate(),
    5
  );

  const allMoodOptions: MoodOption[] = [...MOOD_OPTIONS, ...customMoods];
  const selectedMoods: MoodOption[] = selectedMoodIds
    .map((id) => allMoodOptions.find((m) => m.id === id))
    .filter((m): m is MoodOption => Boolean(m));
  const dailyTeacherGreeting = getDailyTeacherGreeting(activeDate);

  useEffect(() => {
    const current = loadDrafts();
    saveDrafts({
      ...current,
      customMoodsByStudent: {
        ...current.customMoodsByStudent,
        [student.id]: customMoods,
      },
      studentForms: {
        ...current.studentForms,
        [student.id]: {
          selectedMoodId: selectedMoodIds[0] ?? null,
          selectedMoodIds,
          moodReason,
          messageToTeacher,
          counselingTarget,
          topic,
          customTopic,
          preferredTime,
          scheduledDate,
          counselingMessage,
        },
      },
    });
  }, [
    student.id,
    customMoods,
    selectedMoodIds,
    moodReason,
    messageToTeacher,
    counselingTarget,
    topic,
    customTopic,
    preferredTime,
    scheduledDate,
    counselingMessage,
  ]);

  // Privacy guard: only show entries owned by the currently selected student
  const myGreetings = morningGreetings.filter((item) => item.studentId === student.id);
  const myGreetingsOnActiveDate = myGreetings.filter((item) => item.date === activeDate);
  const myCounselings = counselingRequests.filter((item) => item.studentId === student.id);

  const handleToggleMood = (moodId: MoodId) => {
    setSelectedMoodIds((prev) => {
      if (prev.includes(moodId)) {
        setGreetingError('');
        return prev.filter((id) => id !== moodId);
      }
      if (prev.length >= MAX_MOOD_SELECTION) {
        setGreetingError(`기분 이모티콘은 한 번에 최대 ${MAX_MOOD_SELECTION}개까지 선택할 수 있어요.`);
        return prev;
      }
      setGreetingError('');
      return [...prev, moodId];
    });
  };

  const handleSelectPreset = (preset: AddableMoodPreset) => {
    setChosenPreset(preset);
    setCustomMoodLabel(preset.label);
    if (customMoodError) setCustomMoodError('');
  };

  const handleAddCustomMood = () => {
    const cleanLabel = customMoodLabel.trim().slice(0, 20);
    if (!cleanLabel) {
      setCustomMoodError('감정 이름을 1글자 이상 입력해 주세요.');
      return;
    }

    const existing = allMoodOptions.find(
      (m) => m.emoji === chosenPreset.emoji && m.label === cleanLabel
    );
    if (existing) {
      setSelectedMoodIds((prev) =>
        prev.includes(existing.id) || prev.length >= MAX_MOOD_SELECTION
          ? prev
          : [...prev, existing.id]
      );
      setIsMoodAdderOpen(false);
      setCustomMoodError('');
      setGreetingError('');
      return;
    }

    const newId = `custom-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 5)}`;
    const newMood: MoodOption = {
      id: newId,
      emoji: chosenPreset.emoji,
      label: cleanLabel,
      isCustom: true,
    };

    setCustomMoods((prev) => [...prev, newMood]);
    setSelectedMoodIds((prev) =>
      prev.length >= MAX_MOOD_SELECTION ? prev : [...prev, newId]
    );
    setIsMoodAdderOpen(false);
    setCustomMoodError('');
    setGreetingError('');
  };

  const handleRemoveCustomMood = (moodId: string) => {
    setCustomMoods((prev) => prev.filter((m) => m.id !== moodId));
    setSelectedMoodIds((prev) => prev.filter((id) => id !== moodId));
  };

  const handleMorningGreetingSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (selectedMoods.length === 0) {
      setGreetingError('오늘의 기분 이모티콘을 1개 이상 선택해 주세요.');
      return;
    }

    const trimmedReason = moodReason.trim();
    if (!trimmedReason) {
      setGreetingError('기분이 든 간단한 이유를 적어 주세요.');
      return;
    }

    setGreetingError('');
    onSubmitMorningGreeting(
      student.id,
      selectedMoods,
      trimmedReason,
      messageToTeacher.trim()
    );
    setSelectedMoodIds([]);
    setMoodReason('');
    setMessageToTeacher('');
  };

  const handleCounselingDateChange = (nextDate: string) => {
    if (!nextDate) return;
    if (!isWeekdayIsoDate(nextDate)) {
      const snapped = getNearestWeekdayIsoDate(nextDate);
      setScheduledDate(snapped);
      setDateNotice(
        `토·일요일은 상담 날짜로 고를 수 없어 가장 가까운 평일(${formatKoreanDate(snapped)})로 맞추었어요.`
      );
      return;
    }
    setDateNotice('');
    setScheduledDate(nextDate);
    if (counselingError) setCounselingError('');
  };

  const handleCounselingSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!isWeekdayIsoDate(scheduledDate)) {
      setCounselingError('상담 날짜는 월~금 평일 중에서 선택해 주세요.');
      return;
    }

    const trimmedCustomTopic = topic === '기타' ? customTopic.trim() : '';
    if (topic === '기타' && !trimmedCustomTopic) {
      setCounselingError('기타를 선택한 경우 자세한 상담 주제를 적어 주세요.');
      return;
    }

    const trimmedMsg = counselingMessage.trim();
    if (!trimmedMsg) {
      setCounselingError('전하고 싶은 이야기를 간단히 적어 주세요.');
      return;
    }

    setCounselingError('');
    setDateNotice('');
    onSubmitCounseling(
      student.id,
      counselingTarget,
      topic,
      trimmedCustomTopic,
      preferredTime,
      scheduledDate,
      trimmedMsg
    );
    setCounselingMessage('');
    if (topic === '기타') {
      setCustomTopic('');
    }
  };

  const filteredPresets = ADDABLE_MOOD_PRESETS.filter(
    (preset) => preset.category === selectedPresetCategory
  );

  return (
    <section
      aria-label="학생 아침인사 및 선생님 상담 신청"
      className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start"
    >
      {/* Left: Morning Greeting */}
      <div
        id="morning-greeting"
        className="rounded-3xl bg-white border border-slate-200 p-5 sm:p-7 flex flex-col gap-5"
      >
        <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#E0F2FE] border border-[#BAE6FD] flex items-center justify-center text-[#0284C7] shrink-0">
              <Sun className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">
                {student.name}의 아침인사
              </h1>
              <p className="text-sm text-slate-600">
                오늘의 기분과 선생님께 전하고 싶은 한마디를 적어 보세요.
              </p>
            </div>
          </div>
          <CharacterAvatar character={student.character} size="sm" />
        </div>

        {/* Daily Teacher Morning Greeting + Date & Privacy Banner */}
        <div className="flex flex-col gap-2.5">
          <div
            aria-label="오늘의 선생님 아침인사"
            className="rounded-2xl bg-[#FFFBEB] border border-[#FDE68A] px-4 py-3.5 flex items-start gap-3"
          >
            <span className="text-2xl leading-none shrink-0 mt-0.5" aria-hidden="true">
              {dailyTeacherGreeting.emoji}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-[#92400E] tabular-nums">
                오늘의 선생님 아침인사 · {formatKoreanDate(activeDate)}
              </p>
              <p className="text-sm font-medium text-slate-900 mt-1 leading-relaxed">
                {dailyTeacherGreeting.message}
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-slate-50 border border-slate-200 px-4 py-2.5 flex items-center justify-between gap-2 text-sm">
            <span className="inline-flex items-center gap-2 font-semibold text-slate-800">
              <Calendar className="w-4 h-4 text-[#0284C7] shrink-0" aria-hidden="true" />
              <span>아침인사 날짜</span>
            </span>
            <span className="font-bold text-[#0369A1] tabular-nums">
              {formatKoreanDate(activeDate)}
            </span>
          </div>

          <div className="rounded-xl bg-[#F0F9FF] border border-[#BAE6FD] px-4 py-3 flex items-center gap-2.5 text-sm text-[#0C4A6E]">
            <Lock className="w-4 h-4 shrink-0 text-[#0284C7]" aria-hidden="true" />
            <span>내가 쓴 아침인사는 선생님만 볼 수 있고, 다른 친구에게는 보이지 않아요.</span>
          </div>
        </div>

        <form onSubmit={handleMorningGreetingSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-sm font-bold text-slate-900">
                  1. 오늘의 기분을 이모티콘으로 선택해요
                </span>
                <p className="text-xs text-slate-500 mt-0.5">
                  여러 개를 함께 선택할 수 있어요 (최대 {MAX_MOOD_SELECTION}개)
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsMoodAdderOpen((prev) => !prev)}
                aria-expanded={isMoodAdderOpen}
                className="inline-flex items-center gap-1 min-h-8 px-3 py-1 text-xs font-semibold text-[#0369A1] bg-[#F0F9FF] hover:bg-[#E0F2FE] border border-[#BAE6FD] rounded-xl transition-colors whitespace-nowrap cursor-pointer"
              >
                {isMoodAdderOpen ? (
                  <>
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>추가 닫기</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>감정 이모티콘 추가</span>
                  </>
                )}
              </button>
            </div>

            {isMoodAdderOpen && (
              <div className="rounded-2xl bg-[#F0F9FF]/70 border border-[#BAE6FD] p-4 flex flex-col gap-3.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#0C4A6E]">
                    <Sparkles className="w-4 h-4 text-[#0284C7]" aria-hidden="true" />
                    <span>추가 가능한 감정 이모티콘을 골라 보세요</span>
                  </div>
                </div>

                {/* Category tabs */}
                <div
                  role="group"
                  aria-label="감정 이모티콘 종류"
                  className="flex flex-wrap gap-1.5"
                >
                  {PRESET_CATEGORIES.map((category) => (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedPresetCategory(category)}
                      aria-pressed={selectedPresetCategory === category}
                      className={`min-h-8 px-2.5 py-1 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                        selectedPresetCategory === category
                          ? 'bg-[#0284C7] text-white border-[#0284C7]'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>

                {/* Preset Emoticon Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {filteredPresets.map((preset) => {
                    const isChosen = chosenPreset.id === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => handleSelectPreset(preset)}
                        aria-pressed={isChosen}
                        className={`min-h-12 px-2.5 py-2 rounded-xl border flex items-center gap-2 text-left transition-colors cursor-pointer ${
                          isChosen
                            ? 'bg-white border-[#0284C7] ring-2 ring-[#0284C7]/25 text-[#0C4A6E] font-bold'
                            : 'bg-white/90 border-slate-200 text-slate-700 hover:bg-white font-medium'
                        }`}
                      >
                        <span className="text-xl leading-none shrink-0" aria-hidden="true">
                          {preset.emoji}
                        </span>
                        <span className="text-xs truncate">{preset.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Customizable label + Add button */}
                <div className="flex flex-col sm:flex-row sm:items-end gap-2 pt-1 border-t border-[#BAE6FD]/70">
                  <div className="flex-1 flex flex-col gap-1">
                    <label
                      htmlFor="custom-mood-label-input"
                      className="text-xs font-semibold text-[#0C4A6E]"
                    >
                      선택한 이모티콘 ({chosenPreset.emoji}) 이름 (직접 바꿀 수 있어요)
                    </label>
                    <input
                      id="custom-mood-label-input"
                      type="text"
                      maxLength={20}
                      value={customMoodLabel}
                      onChange={(e) => {
                        setCustomMoodLabel(e.target.value);
                        if (customMoodError) setCustomMoodError('');
                      }}
                      placeholder="예: 체육대회 설렘!"
                      className="w-full min-h-10 rounded-xl bg-white border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleAddCustomMood}
                    className="inline-flex items-center justify-center gap-1 min-h-10 px-4 py-2 text-xs font-semibold text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>이모티콘 추가하기</span>
                  </button>
                </div>

                {customMoodError && (
                  <p className="text-xs font-semibold text-red-700">{customMoodError}</p>
                )}
              </div>
            )}

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {allMoodOptions.map((mood) => {
                const isActive = selectedMoodIds.includes(mood.id);
                return (
                  <div key={mood.id} className="relative">
                    <button
                      type="button"
                      onClick={() => handleToggleMood(mood.id)}
                      aria-pressed={isActive}
                      className={`w-full min-h-14 px-3 py-2.5 rounded-2xl border flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] ${
                        isActive
                          ? 'bg-[#E0F2FE] border-[#0284C7] ring-1 ring-[#0284C7] text-[#0C4A6E] font-bold'
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 font-medium'
                      }`}
                    >
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute top-1.5 left-1.5 w-4 h-4 rounded-full bg-[#0284C7] text-white flex items-center justify-center"
                        >
                          <Check className="w-2.5 h-2.5" />
                        </span>
                      )}
                      <span className="text-2xl leading-none" aria-hidden="true">
                        {mood.emoji}
                      </span>
                      <span className="text-xs truncate max-w-full">{mood.label}</span>
                    </button>
                    {mood.isCustom && (
                      <button
                        type="button"
                        onClick={() => handleRemoveCustomMood(mood.id)}
                        aria-label={`${mood.label} 추가 이모티콘 삭제`}
                        title="추가한 이모티콘 지우기"
                        className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-white border border-slate-300 text-slate-500 hover:text-red-600 hover:border-red-300 flex items-center justify-center shadow-xs cursor-pointer"
                      >
                        <X className="w-3 h-3" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            {selectedMoods.length > 0 && (
              <div className="rounded-xl bg-[#F0F9FF] border border-[#BAE6FD] px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs text-[#0C4A6E]">
                <p className="min-w-0 font-semibold leading-relaxed">
                  선택한 기분 ({selectedMoods.length}개):{' '}
                  <span className="font-bold">
                    {selectedMoods.map((m) => `${m.emoji} ${m.label}`).join(' · ')}
                  </span>
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedMoodIds([])}
                  className="text-xs font-semibold text-[#0369A1] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  선택 비우기
                </button>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="mood-reason-input" className="text-sm font-bold text-slate-900">
              2. 왜 이런 기분이 들었나요? (간단한 이유)
            </label>
            <textarea
              id="mood-reason-input"
              rows={2}
              value={moodReason}
              onChange={(e) => {
                setMoodReason(e.target.value);
                if (greetingError) setGreetingError('');
              }}
              placeholder="예: 어제 푹 자서 개운해요 / 오늘 체육 시간이 기대돼요 / 아침에 조금 졸려요"
              className="w-full rounded-xl bg-white border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="teacher-word-input" className="text-sm font-bold text-slate-900">
              3. 선생님에게 하고 싶은 한마디
            </label>
            <textarea
              id="teacher-word-input"
              rows={2}
              value={messageToTeacher}
              onChange={(e) => setMessageToTeacher(e.target.value)}
              placeholder="예: 선생님 오늘도 좋은 하루 보내세요! / 오늘 급식이 기대돼요"
              className="w-full rounded-xl bg-white border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
            />
          </div>

          {greetingError && (
            <p className="text-xs font-semibold text-red-700">{greetingError}</p>
          )}

          <button
            type="submit"
            className="min-h-11 px-5 py-2.5 text-sm font-semibold text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-xl transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
          >
            선생님께 아침인사 보내기
          </button>
        </form>

        {/* Student's own morning greetings for the active date */}
        <div className="pt-4 border-t border-slate-100 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-bold text-slate-800">
              {formatKoreanDate(activeDate)} 내가 보낸 아침인사 ({myGreetingsOnActiveDate.length})
            </h2>
            <a
              href="#greeting-calendar"
              className="text-xs font-semibold text-[#0284C7] hover:underline whitespace-nowrap"
            >
              달력에서 전체 보기
            </a>
          </div>
          {myGreetingsOnActiveDate.length === 0 ? (
            <p className="text-xs text-slate-500 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3">
              아직 이 날짜에 보낸 아침인사가 없어요. 위 칸에서 기분을 골라 인사를 전해 보세요!
            </p>
          ) : (
            <ul className="flex flex-col gap-3">
              {myGreetingsOnActiveDate.map((item) => (
                <li
                  key={item.id}
                  className="rounded-2xl bg-slate-50 border border-slate-200 p-4 flex flex-col gap-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-slate-900 tabular-nums">
                      {item.moods.map((m) => `${m.emoji} ${m.label}`).join(' · ')} · {item.createdAt} 제출
                    </span>
                    {item.teacherChecked ? (
                      <span className="inline-flex items-center gap-1 font-bold text-emerald-700 whitespace-nowrap">
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>선생님 확인 완료</span>
                      </span>
                    ) : (
                      <span className="font-semibold text-amber-700 whitespace-nowrap">
                        선생님 확인 대기 중
                      </span>
                    )}
                  </div>
                  <div className="text-sm text-slate-800 space-y-1.5">
                    <p>
                      <strong className="text-slate-900">기분 이유:</strong> {item.reason}
                    </p>
                    {item.messageToTeacher && (
                      <p>
                        <strong className="text-[#0369A1]">선생님께 한마디:</strong>{' '}
                        {item.messageToTeacher}
                      </p>
                    )}
                  </div>
                  {item.teacherReply && (
                    <div className="rounded-xl bg-[#F0F9FF] border border-[#BAE6FD] px-3.5 py-2.5 text-xs text-[#0C4A6E]">
                      <strong>선생님 답장:</strong> {item.teacherReply}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Right: Teacher Counseling Request */}
      <div
        id="counseling-request"
        className="rounded-3xl bg-white border border-slate-200 p-5 sm:p-7 flex flex-col gap-5"
      >
        <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#EEF2FF] border border-[#C7D2FE] flex items-center justify-center text-[#4F46E5] shrink-0">
              <HeartHandshake className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                선생님께 상담 신청하기
              </h2>
              <p className="text-sm text-slate-600">
                비밀이 보장되며, 신청 내역은 나와 선생님만 볼 수 있어요.
              </p>
            </div>
          </div>
          <MessageCircleHeart className="w-6 h-6 text-[#4F46E5] shrink-0" aria-hidden="true" />
        </div>

        <form onSubmit={handleCounselingSubmit} className="flex flex-col gap-4">
          {/* Recipient Selector: Teacher vs Wee Class */}
          <div className="flex flex-col gap-2">
            <span className="text-sm font-bold text-slate-900">어디에 상담을 신청할까요?</span>
            <div
              role="group"
              aria-label="상담 신청 대상 선택"
              className="grid grid-cols-2 gap-2"
            >
              <button
                type="button"
                onClick={() => {
                  setCounselingTarget('teacher');
                  if (counselingError) setCounselingError('');
                }}
                aria-pressed={counselingTarget === 'teacher'}
                className={`min-h-11 px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl border transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] ${
                  counselingTarget === 'teacher'
                    ? 'bg-[#4F46E5] text-white border-[#4F46E5]'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                선생님께 신청
              </button>
              <button
                type="button"
                onClick={() => {
                  setCounselingTarget('wee');
                  if (counselingError) setCounselingError('');
                }}
                aria-pressed={counselingTarget === 'wee'}
                className={`min-h-11 px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl border transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] ${
                  counselingTarget === 'wee'
                    ? 'bg-[#0284C7] text-white border-[#0284C7]'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                Wee클래스에 신청
              </button>
            </div>
            <p className="text-xs text-slate-500">
              {counselingTarget === 'wee'
                ? 'Wee클래스 상담을 선택해도 담임 선생님이 내용을 함께 확인하고 안내해 주셔요.'
                : '담임 선생님과 조용히 이야기 나누고 싶을 때 선택해 주세요.'}
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-sm font-bold text-slate-900">어떤 이야기를 나누고 싶나요?</span>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {COUNSELING_TOPICS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => {
                    setTopic(item);
                    if (counselingError) setCounselingError('');
                  }}
                  aria-pressed={topic === item}
                  className={`min-h-10 px-3.5 py-1.5 text-xs font-semibold rounded-xl border transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] ${
                    topic === item
                      ? 'bg-[#4F46E5] text-white border-[#4F46E5]'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            {topic === '기타' && (
              <div className="flex flex-col gap-1.5 pt-1">
                <label
                  htmlFor="counseling-custom-topic-input"
                  className="text-xs font-bold text-[#4F46E5]"
                >
                  기타 상담 주제 자세히 적기
                </label>
                <input
                  id="counseling-custom-topic-input"
                  type="text"
                  maxLength={60}
                  value={customTopic}
                  onChange={(e) => {
                    setCustomTopic(e.target.value);
                    if (counselingError) setCounselingError('');
                  }}
                  placeholder="예: 동아리 활동 고민 / 잠을 잘 못 자서 고민이에요"
                  className="w-full min-h-10 rounded-xl bg-white border border-[#C7D2FE] px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
                />
              </div>
            )}
          </div>

          <div className="flex flex-col gap-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label htmlFor="counseling-date-input" className="text-sm font-bold text-slate-900">
                원하는 평일 날짜 (월~금)
              </label>
              <span className="text-xs font-semibold text-[#4F46E5] tabular-nums">
                선택됨: {formatKoreanDate(scheduledDate)}
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {upcomingWeekdays.map((wd) => {
                const isSelected = scheduledDate === wd.isoDate;
                return (
                  <button
                    key={wd.isoDate}
                    type="button"
                    onClick={() => handleCounselingDateChange(wd.isoDate)}
                    aria-pressed={isSelected}
                    className={`min-h-9 px-3 py-1.5 text-xs font-semibold rounded-xl border transition-colors whitespace-nowrap tabular-nums cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] ${
                      isSelected
                        ? 'bg-[#4F46E5] text-white border-[#4F46E5]'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {wd.shortLabel}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <span className="text-xs text-slate-500 whitespace-nowrap">다른 평일 직접 고르기:</span>
              <input
                id="counseling-date-input"
                type="date"
                value={scheduledDate}
                onChange={(e) => handleCounselingDateChange(e.target.value)}
                className="sm:w-52 min-h-10 rounded-xl bg-white border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-900 tabular-nums focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
              />
            </div>

            {dateNotice && (
              <p className="text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2">
                {dateNotice}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="text-sm font-bold text-slate-900">원하는 시간</span>
            <div className="flex flex-wrap gap-1.5">
              {COUNSELING_PREFERRED_TIMES.map((timeOption) => (
                <button
                  key={timeOption}
                  type="button"
                  onClick={() => setPreferredTime(timeOption)}
                  aria-pressed={preferredTime === timeOption}
                  className={`min-h-10 px-3 py-1.5 text-xs font-semibold rounded-xl border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] ${
                    preferredTime === timeOption
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {timeOption}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="counseling-message-input" className="text-sm font-bold text-slate-900">
              {counselingTarget === 'wee' ? 'Wee클래스 상담 전할 말' : '선생님께 전할 말'}
            </label>
            <textarea
              id="counseling-message-input"
              rows={2}
              value={counselingMessage}
              onChange={(e) => {
                setCounselingMessage(e.target.value);
                if (counselingError) setCounselingError('');
              }}
              placeholder="예: 쉬는시간에 잠깐 이야기 나누고 싶어요 / 친구 일로 고민이 있어요"
              className="w-full rounded-xl bg-white border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
            />
          </div>

          {counselingError && (
            <p className="text-xs font-semibold text-red-700">{counselingError}</p>
          )}

          <button
            type="submit"
            className={`min-h-11 px-5 py-2.5 text-sm font-semibold text-white rounded-xl transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 ${
              counselingTarget === 'wee'
                ? 'bg-[#0284C7] hover:bg-[#0369A1] focus-visible:ring-[#0284C7]'
                : 'bg-[#4F46E5] hover:bg-[#4338CA] focus-visible:ring-[#4F46E5]'
            }`}
          >
            {counselingTarget === 'wee' ? 'Wee클래스에 상담 신청하기' : '선생님께 상담 신청하기'}
          </button>
        </form>

        {/* Student's own counseling requests */}
        <div className="pt-4 border-t border-slate-100 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-800">
              나의 상담 신청 내역 ({myCounselings.length})
            </h3>
            <a
              href="#greeting-calendar"
              className="text-xs font-semibold text-[#4F46E5] hover:underline whitespace-nowrap"
            >
              달력에서 상담 일정 보기
            </a>
          </div>
          {myCounselings.length === 0 ? (
            <p className="text-xs text-slate-500 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3">
              아직 신청한 상담이 없어요. 도움이 필요할 때 평일 날짜를 골라 언제든 신청해 주세요.
            </p>
          ) : (
            <ul className="flex flex-col gap-3">
              {myCounselings.map((req) => (
                <li
                  key={req.id}
                  className="rounded-2xl bg-slate-50 border border-slate-200 p-4 flex flex-col gap-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#4F46E5]">
                      {formatCounselingTargetLabel(req.target)} ·{' '}
                      {formatCounselingTopicLabel(req.topic, req.customTopic)} · {req.preferredTime}
                    </span>
                    <span
                      className={`font-bold whitespace-nowrap ${
                        req.status === 'completed'
                          ? 'text-emerald-700'
                          : req.status === 'confirmed'
                          ? 'text-[#0284C7]'
                          : 'text-amber-700'
                      }`}
                    >
                      {req.status === 'completed'
                        ? '상담 완료'
                        : req.status === 'confirmed'
                        ? '선생님 수락 완료 (달력 저장됨)'
                        : '수락 대기 중'}
                    </span>
                  </div>
                  <p className="text-sm text-slate-800">{req.message}</p>
                  {req.teacherReply && (
                    <div className="rounded-xl bg-[#EEF2FF] border border-[#C7D2FE] px-3.5 py-2.5 text-xs text-slate-800">
                      <strong className="text-[#4F46E5]">선생님 답장</strong>
                      {req.teacherReplyAt && (
                        <span className="text-slate-500 tabular-nums"> · {req.teacherReplyAt}</span>
                      )}
                      <p className="mt-1 text-slate-800 leading-relaxed">{req.teacherReply}</p>
                    </div>
                  )}
                  <p className="text-xs text-slate-500 tabular-nums">
                    상담 날짜: {formatKoreanDate(req.scheduledDate)} · {req.createdAt} 신청
                    {req.forwardedToWee
                      ? ` · Wee클래스 전달 완료${req.forwardedAt ? ` (${req.forwardedAt})` : ''}`
                      : ''}
                    {req.status === 'completed' && req.completedAt
                      ? ` · ${req.completedAt} 상담 완료`
                      : ''}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
