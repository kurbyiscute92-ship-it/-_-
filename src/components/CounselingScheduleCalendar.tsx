import { useEffect, useState } from 'react';
import {
  CalendarClock,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HeartHandshake,
  MessageSquareReply,
  Pencil,
  RotateCcw,
  Send,
} from 'lucide-react';
import {
  COUNSELING_PREFERRED_TIMES,
  formatCounselingTargetLabel,
  formatCounselingTopicLabel,
} from '../data/classroomData';
import type { CounselingRequest, CounselingStatus, Student } from '../types/classroom';
import {
  buildMonthGrid,
  formatKoreanDate,
  formatMonthTitle,
  getTodayIsoDate,
} from '../utils/dateUtils';
import { CharacterAvatar } from './CharacterAvatar';

interface CounselingScheduleCalendarProps {
  activeDate: string;
  counselingRequests: CounselingRequest[];
  students: Student[];
  onUpdateCounselingStatus: (requestId: string, status: CounselingStatus) => void;
  onUpdateCounselingSchedule: (
    requestId: string,
    scheduledDate: string,
    preferredTime: string
  ) => void;
  onReplyCounseling: (requestId: string, replyText: string) => void;
  onForwardCounselingToWee: (requestId: string) => void;
}

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];
type CalendarStatusFilter = 'saved' | 'pending' | 'all';

function parseYearMonth(isoDate: string): { year: number; monthIdx: number } {
  const [y, m] = isoDate.split('-').map(Number);
  if (!y || !m) {
    const now = new Date();
    return { year: now.getFullYear(), monthIdx: now.getMonth() };
  }
  return { year: y, monthIdx: m - 1 };
}

export function CounselingScheduleCalendar({
  activeDate,
  counselingRequests,
  students,
  onUpdateCounselingStatus,
  onUpdateCounselingSchedule,
  onReplyCounseling,
  onForwardCounselingToWee,
}: CounselingScheduleCalendarProps) {
  const initialYm = parseYearMonth(activeDate);
  const [viewYear, setViewYear] = useState<number>(initialYm.year);
  const [viewMonthIdx, setViewMonthIdx] = useState<number>(initialYm.monthIdx);
  const [selectedDate, setSelectedDate] = useState<string>(activeDate);
  const [studentFilter, setStudentFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<CalendarStatusFilter>('saved');

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editDate, setEditDate] = useState<string>(activeDate);
  const [editTime, setEditTime] = useState<string>('쉬는시간');
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});
  const [editingReplyId, setEditingReplyId] = useState<string | null>(null);

  const todayIso = getTodayIsoDate();

  useEffect(() => {
    setSelectedDate(activeDate);
    const nextYm = parseYearMonth(activeDate);
    setViewYear(nextYm.year);
    setViewMonthIdx(nextYm.monthIdx);
  }, [activeDate]);

  const effectiveStudentFilter =
    studentFilter === 'all' || students.some((s) => s.id === studentFilter)
      ? studentFilter
      : 'all';

  const studentFilteredRequests = counselingRequests.filter(
    (item) => effectiveStudentFilter === 'all' || item.studentId === effectiveStudentFilter
  );
  const pendingTotalCount = studentFilteredRequests.filter((r) => r.status === 'pending').length;

  const visibleRequests = studentFilteredRequests.filter((item) => {
    if (statusFilter === 'saved') {
      return item.status === 'confirmed' || item.status === 'completed';
    }
    if (statusFilter === 'pending') {
      return item.status === 'pending';
    }
    return true;
  });

  const requestsByDate = new Map<string, CounselingRequest[]>();
  for (const item of visibleRequests) {
    const dateKey = item.scheduledDate || activeDate;
    const list = requestsByDate.get(dateKey) ?? [];
    list.push(item);
    requestsByDate.set(dateKey, list);
  }

  const cells = buildMonthGrid(viewYear, viewMonthIdx);
  const selectedDayRequests = requestsByDate.get(selectedDate) ?? [];
  const selectedPendingCount = selectedDayRequests.filter((r) => r.status === 'pending').length;
  const selectedConfirmedCount = selectedDayRequests.filter((r) => r.status === 'confirmed').length;
  const selectedCompletedCount = selectedDayRequests.filter((r) => r.status === 'completed').length;

  const handlePrevMonth = () => {
    const prev = new Date(viewYear, viewMonthIdx - 1, 1);
    setViewYear(prev.getFullYear());
    setViewMonthIdx(prev.getMonth());
  };

  const handleNextMonth = () => {
    const next = new Date(viewYear, viewMonthIdx + 1, 1);
    setViewYear(next.getFullYear());
    setViewMonthIdx(next.getMonth());
  };

  const handleJumpToDate = (targetIso: string) => {
    const target = parseYearMonth(targetIso);
    setViewYear(target.year);
    setViewMonthIdx(target.monthIdx);
    setSelectedDate(targetIso);
  };

  const getStudentAvatar = (studentId: string) => {
    return students.find((s) => s.id === studentId)?.character;
  };

  const startEditingSchedule = (req: CounselingRequest) => {
    setEditingId(req.id);
    setEditDate(req.scheduledDate || selectedDate);
    setEditTime(req.preferredTime);
  };

  const handleSaveSchedule = (reqId: string) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(editDate)) return;
    onUpdateCounselingSchedule(reqId, editDate, editTime);
    setEditingId(null);
    if (editDate !== selectedDate) {
      handleJumpToDate(editDate);
    }
  };

  return (
    <section
      id="counseling-calendar"
      aria-labelledby="counseling-calendar-heading"
      className="rounded-3xl bg-white border border-slate-200 p-5 sm:p-7 flex flex-col gap-6"
    >
      {/* Header */}
      <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4 pb-5 border-b border-slate-100">
        <div className="flex items-start sm:items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-[#EEF2FF] border border-[#C7D2FE] flex items-center justify-center text-[#4F46E5] shrink-0">
            <CalendarClock className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <h2
              id="counseling-calendar-heading"
              className="text-xl font-bold text-slate-900"
            >
              교사용 상담 일정 달력
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              학생의 상담 신청을 수락하면 교사 달력과 학생 달력에 일정이 함께 저장됩니다.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start xl:self-auto">
          {/* Status filter */}
          <div
            role="group"
            aria-label="상담 일정 상태 필터"
            className="inline-flex p-1 rounded-xl bg-slate-100 border border-slate-200 shrink-0"
          >
            <button
              type="button"
              onClick={() => setStatusFilter('saved')}
              aria-pressed={statusFilter === 'saved'}
              className={`min-h-9 px-3 py-1 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                statusFilter === 'saved'
                  ? 'bg-white text-[#4F46E5] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              수락·완료 일정
            </button>
            <button
              type="button"
              onClick={() => setStatusFilter('pending')}
              aria-pressed={statusFilter === 'pending'}
              className={`min-h-9 px-3 py-1 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                statusFilter === 'pending'
                  ? 'bg-white text-amber-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              수락 대기 ({pendingTotalCount})
            </button>
            <button
              type="button"
              onClick={() => setStatusFilter('all')}
              aria-pressed={statusFilter === 'all'}
              className={`min-h-9 px-3 py-1 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                statusFilter === 'all'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              전체
            </button>
          </div>

          {/* Student filter */}
          {students.length > 0 && (
            <div
              role="group"
              aria-label="상담 달력 학생별 필터"
              className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-100 border border-slate-200"
            >
              <button
                type="button"
                onClick={() => setStudentFilter('all')}
                aria-pressed={effectiveStudentFilter === 'all'}
                className={`min-h-9 px-3 py-1 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  effectiveStudentFilter === 'all'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                전체 학생
              </button>
              {students.map((student) => (
                <button
                  key={student.id}
                  type="button"
                  onClick={() => setStudentFilter(student.id)}
                  aria-pressed={effectiveStudentFilter === student.id}
                  className={`min-h-9 px-3 py-1 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                    effectiveStudentFilter === student.id
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {student.name}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Main Split: Monthly Calendar Grid + Selected Date Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Calendar Grid */}
        <div className="lg:col-span-7 flex flex-col gap-3">
          {/* Month Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrevMonth}
                aria-label="이전 달"
                className="w-10 h-10 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 flex items-center justify-center text-slate-700 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 px-2 tabular-nums">
                {formatMonthTitle(viewYear, viewMonthIdx)}
              </h3>
              <button
                type="button"
                onClick={handleNextMonth}
                aria-label="다음 달"
                className="w-10 h-10 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 flex items-center justify-center text-slate-700 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => handleJumpToDate(todayIso)}
              className="min-h-10 px-3.5 py-1.5 text-xs font-semibold text-[#4F46E5] bg-[#EEF2FF] hover:bg-[#E0E7FF] border border-[#C7D2FE] rounded-xl transition-colors whitespace-nowrap cursor-pointer"
            >
              오늘로 이동
            </button>
          </div>

          {/* Weekday Header */}
          <div className="grid grid-cols-7 gap-1.5 text-center">
            {WEEKDAYS.map((dayName, idx) => (
              <div
                key={dayName}
                className={`py-2 text-xs font-semibold ${
                  idx === 0
                    ? 'text-rose-600'
                    : idx === 6
                    ? 'text-[#0284C7]'
                    : 'text-slate-500'
                }`}
              >
                {dayName}
              </div>
            ))}
          </div>

          {/* Day Cells */}
          <div className="grid grid-cols-7 gap-1.5">
            {cells.map((cell) => {
              const dayRequests = requestsByDate.get(cell.isoDate) ?? [];
              const isSelected = selectedDate === cell.isoDate;
              const isToday = todayIso === cell.isoDate;
              const activeCount = dayRequests.filter((r) => r.status !== 'completed').length;

              return (
                <button
                  key={cell.isoDate}
                  type="button"
                  onClick={() => setSelectedDate(cell.isoDate)}
                  aria-label={`${formatKoreanDate(cell.isoDate)} 상담 일정 ${dayRequests.length}건`}
                  aria-pressed={isSelected}
                  className={`min-h-[78px] sm:min-h-[90px] rounded-2xl border p-1.5 sm:p-2 flex flex-col items-start justify-between text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] ${
                    isSelected
                      ? 'bg-[#EEF2FF] border-[#4F46E5] ring-1 ring-[#4F46E5]'
                      : isToday
                      ? 'bg-slate-50 border-slate-400'
                      : cell.inCurrentMonth
                      ? 'bg-white border-slate-200 hover:bg-slate-50'
                      : 'bg-slate-50/50 border-slate-100 text-slate-400 hover:bg-slate-50'
                  }`}
                >
                  <div className="w-full flex items-center justify-between gap-1">
                    <span
                      className={`text-xs font-bold tabular-nums ${
                        !cell.inCurrentMonth
                          ? 'text-slate-400'
                          : isSelected
                          ? 'text-[#4F46E5]'
                          : isToday
                          ? 'text-slate-900'
                          : 'text-slate-700'
                      }`}
                    >
                      {cell.day}
                    </span>
                    {isToday && (
                      <span className="text-[10px] font-semibold text-[#4F46E5] whitespace-nowrap">
                        오늘
                      </span>
                    )}
                  </div>

                  {dayRequests.length > 0 ? (
                    <div className="w-full flex flex-col gap-0.5 pt-1">
                      {dayRequests.slice(0, 2).map((req) => (
                        <div
                          key={req.id}
                          className={`w-full rounded-md px-1 py-0.5 text-[10px] font-semibold truncate ${
                            req.status === 'completed'
                              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200/70'
                              : req.status === 'confirmed'
                              ? 'bg-[#E0F2FE] text-[#0369A1] border border-[#BAE6FD]'
                              : 'bg-amber-50 text-amber-800 border border-amber-200'
                          }`}
                          title={`${req.studentName} (${req.preferredTime} · ${req.topic})`}
                        >
                          {req.studentName}
                        </div>
                      ))}
                      {dayRequests.length > 2 && (
                        <span className="text-[10px] font-semibold text-slate-500 tabular-nums pl-0.5">
                          +{dayRequests.length - 2}건{activeCount > 0 ? ` (예정 ${activeCount})` : ''}
                        </span>
                      )}
                    </div>
                  ) : (
                    <span className="text-[10px] text-slate-300 self-center pb-1" aria-hidden="true">
                      —
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Date Detail Panel */}
        <div className="lg:col-span-5 rounded-2xl bg-slate-50 border border-slate-200 p-4 sm:p-5 flex flex-col gap-4">
          <div className="flex items-start justify-between gap-2 pb-3 border-b border-slate-200">
            <div>
              <p className="text-xs font-semibold text-[#4F46E5]">
                {selectedDate === todayIso ? '오늘 상담 일정' : '선택한 날짜 상담 일정'}
              </p>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-0.5 tabular-nums">
                {formatKoreanDate(selectedDate)}
              </h3>
            </div>
            <div className="text-right">
              <span className="text-xs font-bold text-slate-700 tabular-nums whitespace-nowrap">
                총 {selectedDayRequests.length}건
              </span>
              {selectedDayRequests.length > 0 && (
                <p className="text-[11px] text-slate-500 tabular-nums mt-0.5">
                  대기 {selectedPendingCount} · 확인 {selectedConfirmedCount} · 완료 {selectedCompletedCount}
                </p>
              )}
            </div>
          </div>

          {selectedDayRequests.length === 0 ? (
            <div className="rounded-xl bg-white border border-dashed border-slate-300 p-6 text-center flex flex-col items-center gap-2">
              <HeartHandshake className="w-6 h-6 text-slate-300" aria-hidden="true" />
              <p className="text-sm font-semibold text-slate-700">
                이 날짜에는 예정된 상담 일정이 없어요.
              </p>
              <p className="text-xs text-slate-500">
                달력에서 다른 날짜를 누르거나, 상담 신청 내역에서 날짜를 이 날로 옮길 수 있어요.
              </p>
            </div>
          ) : (
            <ul className="flex flex-col gap-3 max-h-[540px] overflow-y-auto pr-0.5">
              {selectedDayRequests.map((req) => {
                const avatar = getStudentAvatar(req.studentId);
                const isEditing = editingId === req.id;
                const isEditingReply = editingReplyId === req.id;
                const replyDraft = replyDrafts[req.id] ?? '';

                return (
                  <li
                    key={req.id}
                    className="rounded-2xl bg-white border border-slate-200 p-4 flex flex-col gap-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        {avatar && <CharacterAvatar character={avatar} size="sm" />}
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-slate-900 truncate">
                            {req.studentName}
                            <span className="mx-1.5 text-slate-300" aria-hidden="true">
                              ·
                            </span>
                            <span
                              className={
                                req.target === 'wee' ? 'text-[#0284C7]' : 'text-slate-700'
                              }
                            >
                              {formatCounselingTargetLabel(req.target)}
                            </span>
                            <span className="mx-1.5 text-slate-300" aria-hidden="true">
                              ·
                            </span>
                            <span className="text-[#4F46E5]">
                              {formatCounselingTopicLabel(req.topic, req.customTopic)}
                            </span>
                          </p>
                          <p className="text-xs text-slate-500 tabular-nums">
                            {req.preferredTime} 희망 · {req.createdAt} 신청
                            {req.forwardedToWee
                              ? ` · Wee클래스 전달 완료${req.forwardedAt ? ` (${req.forwardedAt})` : ''}`
                              : ''}
                            {req.status === 'completed' && req.completedAt
                              ? ` · ${req.completedAt} 완료`
                              : ''}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`text-xs font-bold whitespace-nowrap shrink-0 ${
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
                          ? '수락 완료'
                          : '수락 대기'}
                      </span>
                    </div>

                    <p className="text-sm text-slate-800 bg-slate-50 rounded-xl p-3 border border-slate-200/70">
                      {req.message}
                    </p>

                    {req.teacherReply && !isEditingReply ? (
                      <div className="rounded-xl bg-[#F0F9FF] border border-[#BAE6FD] px-3 py-2 flex items-start justify-between gap-2 text-xs text-[#0C4A6E]">
                        <div className="min-w-0">
                          <span className="font-bold">선생님 답장</span>
                          {req.teacherReplyAt && (
                            <span className="text-slate-500 tabular-nums">
                              {' '}
                              · {req.teacherReplyAt}
                            </span>
                          )}
                          <p className="mt-1 text-slate-800 leading-relaxed">{req.teacherReply}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setReplyDrafts((prev) => ({
                              ...prev,
                              [req.id]: req.teacherReply ?? '',
                            }));
                            setEditingReplyId(req.id);
                          }}
                          className="px-2 py-1 text-[11px] font-semibold text-[#0369A1] bg-white hover:bg-[#E0F2FE] border border-[#BAE6FD] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          답장 수정
                        </button>
                      </div>
                    ) : (
                      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                        <input
                          type="text"
                          maxLength={500}
                          value={replyDraft}
                          onChange={(e) =>
                            setReplyDrafts((prev) => ({
                              ...prev,
                              [req.id]: e.target.value,
                            }))
                          }
                          placeholder="학생에게 답장 남기기..."
                          aria-label={`${req.studentName} 학생 달력 상담 답장`}
                          className="flex-1 min-h-9 rounded-xl bg-white border border-slate-300 px-3 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
                        />
                        <div className="flex items-center gap-1.5 shrink-0">
                          {isEditingReply && (
                            <button
                              type="button"
                              onClick={() => setEditingReplyId(null)}
                              className="min-h-9 px-2.5 py-1.5 text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors whitespace-nowrap cursor-pointer"
                            >
                              취소
                            </button>
                          )}
                          <button
                            type="button"
                            disabled={!replyDraft.trim()}
                            onClick={() => {
                              onReplyCounseling(req.id, replyDraft.trim());
                              setReplyDrafts((prev) => {
                                const next = { ...prev };
                                delete next[req.id];
                                return next;
                              });
                              setEditingReplyId(null);
                            }}
                            className="inline-flex items-center justify-center gap-1 min-h-9 px-3 py-1.5 text-xs font-semibold text-[#4F46E5] bg-[#EEF2FF] hover:bg-[#E0E7FF] border border-[#C7D2FE] rounded-xl transition-colors whitespace-nowrap cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
                          >
                            <MessageSquareReply className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{isEditingReply ? '답장 저장' : '답장 보내기'}</span>
                          </button>
                        </div>
                      </div>
                    )}

                    {isEditing ? (
                      <div className="rounded-xl bg-[#EEF2FF]/60 border border-[#C7D2FE] p-3 flex flex-col gap-2.5">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          <div className="flex flex-col gap-1">
                            <label
                              htmlFor={`reschedule-date-${req.id}`}
                              className="text-[11px] font-semibold text-slate-700"
                            >
                              상담 날짜
                            </label>
                            <input
                              id={`reschedule-date-${req.id}`}
                              type="date"
                              value={editDate}
                              onChange={(e) => setEditDate(e.target.value)}
                              className="w-full min-h-9 rounded-lg bg-white border border-slate-300 px-2.5 py-1 text-xs font-medium text-slate-900 tabular-nums focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
                            />
                          </div>
                          <div className="flex flex-col gap-1">
                            <label
                              htmlFor={`reschedule-time-${req.id}`}
                              className="text-[11px] font-semibold text-slate-700"
                            >
                              상담 시간
                            </label>
                            <select
                              id={`reschedule-time-${req.id}`}
                              value={editTime}
                              onChange={(e) => setEditTime(e.target.value)}
                              className="w-full min-h-9 rounded-lg bg-white border border-slate-300 px-2.5 py-1 text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
                            >
                              {COUNSELING_PREFERRED_TIMES.map((timeOpt) => (
                                <option key={timeOpt} value={timeOpt}>
                                  {timeOpt}
                                </option>
                              ))}
                              {!COUNSELING_PREFERRED_TIMES.includes(
                                editTime as (typeof COUNSELING_PREFERRED_TIMES)[number]
                              ) && <option value={editTime}>{editTime}</option>}
                            </select>
                          </div>
                        </div>

                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => setEditingId(null)}
                            className="min-h-8 px-3 py-1 text-xs font-semibold text-slate-600 bg-white hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors cursor-pointer"
                          >
                            취소
                          </button>
                          <button
                            type="button"
                            onClick={() => handleSaveSchedule(req.id)}
                            className="min-h-8 px-3 py-1 text-xs font-semibold text-white bg-[#4F46E5] hover:bg-[#4338CA] rounded-lg transition-colors cursor-pointer"
                          >
                            일정 저장
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-wrap items-center gap-2 pt-0.5">
                        {req.status !== 'completed' ? (
                          <>
                            {req.status === 'pending' && (
                              <button
                                type="button"
                                onClick={() => onUpdateCounselingStatus(req.id, 'confirmed')}
                                className="inline-flex items-center justify-center gap-1 min-h-9 px-3 py-1.5 text-xs font-semibold text-[#0369A1] bg-[#F0F9FF] hover:bg-[#E0F2FE] border border-[#BAE6FD] rounded-xl transition-colors whitespace-nowrap cursor-pointer"
                              >
                                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>상담 수락</span>
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => onUpdateCounselingStatus(req.id, 'completed')}
                              className="flex-1 inline-flex items-center justify-center gap-1 min-h-9 px-3 py-1.5 text-xs font-semibold text-white bg-[#4F46E5] hover:bg-[#4338CA] rounded-xl transition-colors whitespace-nowrap cursor-pointer"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>상담 완료 처리</span>
                            </button>
                          </>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onUpdateCounselingStatus(req.id, 'confirmed')}
                            className="inline-flex items-center gap-1 min-h-9 px-3 py-1.5 text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors whitespace-nowrap cursor-pointer"
                          >
                            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>완료 취소</span>
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => startEditingSchedule(req)}
                          className="inline-flex items-center gap-1 min-h-9 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors whitespace-nowrap cursor-pointer"
                        >
                          <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>날짜·시간 변경</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => onForwardCounselingToWee(req.id)}
                          aria-pressed={Boolean(req.forwardedToWee)}
                          className={`inline-flex items-center gap-1 min-h-9 px-3 py-1.5 text-xs font-semibold rounded-xl border transition-colors whitespace-nowrap cursor-pointer ${
                            req.forwardedToWee
                              ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                              : 'bg-white text-[#0369A1] border-[#BAE6FD] hover:bg-[#F0F9FF]'
                          }`}
                        >
                          {req.forwardedToWee ? (
                            <>
                              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Wee클래스 전달 완료</span>
                            </>
                          ) : (
                            <>
                              <Send className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Wee클래스에 전달하기</span>
                            </>
                          )}
                        </button>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
