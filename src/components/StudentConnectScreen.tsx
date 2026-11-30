import { useState, type FormEvent } from 'react';
import { ArrowRight, Calendar, Lock, UserCheck } from 'lucide-react';
import { formatKoreanDate } from '../utils/dateUtils';

interface StudentConnectScreenProps {
  activeDate: string;
  onConnectByInput: (studentNumber: number, studentName: string) => Promise<void>;
}

export function StudentConnectScreen({
  activeDate,
  onConnectByInput,
}: StudentConnectScreenProps) {
  const [numberInput, setNumberInput] = useState<string>('');
  const [nameInput, setNameInput] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const trimmedNumber = numberInput.trim();
    const parsedNumber = Number(trimmedNumber);
    if (
      !trimmedNumber ||
      !Number.isInteger(parsedNumber) ||
      parsedNumber < 1 ||
      parsedNumber > 999
    ) {
      setError('출석 번호는 1부터 999 사이의 숫자로 입력해 주세요.');
      return;
    }

    const trimmedName = nameInput.trim();
    if (!trimmedName) {
      setError('학생 이름을 입력해 주세요.');
      return;
    }
    if (trimmedName.length > 30) {
      setError('이름은 30자 이내로 입력해 주세요.');
      return;
    }

    setError('');
    setIsSubmitting(true);
    try {
      await onConnectByInput(parsedNumber, trimmedName);
    } catch {
      setError('접속 중 문제가 발생했어요. 잠시 후 다시 시도해 주세요.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      aria-labelledby="student-connect-heading"
      className="max-w-xl w-full mx-auto rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 flex flex-col gap-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-[#E0F2FE] border border-[#BAE6FD] flex items-center justify-center text-[#0284C7] shrink-0">
            <UserCheck className="w-6 h-6" aria-hidden="true" />
          </div>
          <div>
            <h1 id="student-connect-heading" className="text-xl sm:text-2xl font-bold text-slate-900">
              내 번호와 이름 입력하고 접속하기
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              본인의 번호와 이름을 작성하면 나만의 아침인사와 상담 신청 화면으로 들어가요.
            </p>
          </div>
        </div>

        <div className="rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 inline-flex items-center gap-1.5 self-start sm:self-auto shrink-0 tabular-nums">
          <Calendar className="w-4 h-4 text-[#0284C7]" aria-hidden="true" />
          <span>{formatKoreanDate(activeDate)}</span>
        </div>
      </div>

      <div className="rounded-2xl bg-[#F0F9FF] border border-[#BAE6FD] px-4 py-3 flex items-center gap-2.5 text-sm text-[#0C4A6E]">
        <Lock className="w-4 h-4 shrink-0 text-[#0284C7]" aria-hidden="true" />
        <span>접속 후 내가 남긴 기분과 상담 이야기는 선생님만 확인할 수 있고, 다른 친구에게는 보이지 않아요.</span>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5">
          <div className="sm:col-span-4 flex flex-col gap-1.5">
            <label htmlFor="student-connect-number" className="text-sm font-bold text-slate-900">
              번호
            </label>
            <input
              id="student-connect-number"
              type="number"
              inputMode="numeric"
              min={1}
              max={999}
              value={numberInput}
              onChange={(e) => {
                setNumberInput(e.target.value);
                if (error) setError('');
              }}
              placeholder="예: 5"
              autoComplete="off"
              className="w-full min-h-12 rounded-xl bg-white border border-slate-300 px-3.5 py-2.5 text-base font-semibold text-slate-900 tabular-nums placeholder:text-slate-400 placeholder:font-normal focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
            />
          </div>

          <div className="sm:col-span-8 flex flex-col gap-1.5">
            <label htmlFor="student-connect-name" className="text-sm font-bold text-slate-900">
              이름
            </label>
            <input
              id="student-connect-name"
              type="text"
              maxLength={30}
              value={nameInput}
              onChange={(e) => {
                setNameInput(e.target.value);
                if (error) setError('');
              }}
              placeholder="예: 김하늘"
              autoComplete="off"
              className="w-full min-h-12 rounded-xl bg-white border border-slate-300 px-3.5 py-2.5 text-base font-semibold text-slate-900 placeholder:text-slate-400 placeholder:font-normal focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
            />
          </div>
        </div>

        {error && (
          <p role="alert" className="text-xs font-semibold text-red-700">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 min-h-12 px-5 py-3 text-sm font-semibold text-white bg-[#0284C7] hover:bg-[#0369A1] disabled:bg-slate-300 disabled:text-slate-500 rounded-xl transition-colors cursor-pointer disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
        >
          <span>{isSubmitting ? '접속하는 중...' : '입력한 번호·이름으로 접속하기'}</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>

        <p className="text-xs text-slate-500 leading-relaxed">
          이미 명단에 있는 번호·이름이면 기존 기록과 이어서 접속되고, 처음 접속하는 학생이면 자동으로 명단에 등록돼요.
        </p>
      </form>
    </section>
  );
}

