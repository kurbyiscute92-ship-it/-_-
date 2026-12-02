import type {
  AddableMoodPreset,
  CharacterTheme,
  CounselingTarget,
  CounselingTopic,
  CouponCatalogItem,
  MoodOption,
  Student,
} from '../types/classroom';

export const CHARACTER_THEMES: Record<'minjun' | 'seoa' | 'jiwoo' | 'hajun', CharacterTheme> = {
  minjun: {
    id: 'squirrel',
    label: '도토리 다람쥐',
    pngSrc: null,
    avatarBg: 'bg-[#FFF0E5]',
    avatarBorder: 'border-[#F7C9A9]',
    accentText: 'text-[#B45309]',
    selectedRing: 'ring-2 ring-[#0284C7]',
  },
  seoa: {
    id: 'cat',
    label: '복숭아 고양이',
    pngSrc: null,
    avatarBg: 'bg-[#FCEEF3]',
    avatarBorder: 'border-[#F3C1D4]',
    accentText: 'text-[#BE185D]',
    selectedRing: 'ring-2 ring-[#0284C7]',
  },
  jiwoo: {
    id: 'bear',
    label: '하늘 곰돌이',
    pngSrc: null,
    avatarBg: 'bg-[#EAF4FF]',
    avatarBorder: 'border-[#B9D8FA]',
    accentText: 'text-[#1D4ED8]',
    selectedRing: 'ring-2 ring-[#0284C7]',
  },
  hajun: {
    id: 'puppy',
    label: '새싹 강아지',
    pngSrc: null,
    avatarBg: 'bg-[#ECF9F1]',
    avatarBorder: 'border-[#B5E6CA]',
    accentText: 'text-[#047857]',
    selectedRing: 'ring-2 ring-[#0284C7]',
  },
};

export const CHARACTER_THEME_OPTIONS: CharacterTheme[] = [
  CHARACTER_THEMES.minjun,
  CHARACTER_THEMES.seoa,
  CHARACTER_THEMES.jiwoo,
  CHARACTER_THEMES.hajun,
];

export const INITIAL_STUDENTS: Student[] = [
  {
    id: 'student-minjun',
    name: '민준',
    number: 1,
    character: CHARACTER_THEMES.minjun,
    balance: 6,
    coupons: [],
  },
  {
    id: 'student-seoa',
    name: '서아',
    number: 2,
    character: CHARACTER_THEMES.seoa,
    balance: 9,
    coupons: [],
  },
  {
    id: 'student-jiwoo',
    name: '지우',
    number: 3,
    character: CHARACTER_THEMES.jiwoo,
    balance: 3,
    coupons: [],
  },
  {
    id: 'student-hajun',
    name: '하준',
    number: 4,
    character: CHARACTER_THEMES.hajun,
    balance: 5,
    coupons: [],
  },
];

export const DEFAULT_COUPON_CATALOG: CouponCatalogItem[] = [
  {
    id: 'coupon-break-song',
    name: '쉬는시간 노래',
    price: 4,
    description: '쉬는시간에 우리 반과 함께 들을 노래 1곡을 신청해요.',
    iconKey: 'music',
    iconBgClass: 'bg-[#FFF0E5]',
    iconTextClass: 'text-[#C2410C]',
  },
  {
    id: 'coupon-notice-exempt',
    name: '알림장 면제',
    price: 5,
    description: '오늘 알림장 쓰기를 1회 면제받을 수 있어요.',
    iconKey: 'notebook',
    iconBgClass: 'bg-[#EAF4FF]',
    iconTextClass: 'text-[#1D4ED8]',
  },
  {
    id: 'coupon-book-report-exempt',
    name: '독후감 면제',
    price: 5,
    description: '이번 주 독후감 과제를 1회 면제받을 수 있어요.',
    iconKey: 'book',
    iconBgClass: 'bg-[#ECF9F1]',
    iconTextClass: 'text-[#047857]',
  },
  {
    id: 'coupon-job-rest',
    name: '직업 휴식',
    price: 5,
    description: '하루 동안 맡은 학급 1인 1역 활동을 쉬어요.',
    iconKey: 'briefcase',
    iconBgClass: 'bg-[#F3EEFF]',
    iconTextClass: 'text-[#6D28D9]',
  },
  {
    id: 'coupon-essay-exempt',
    name: '주제글쓰기 면제',
    price: 6,
    description: '아침 주제글쓰기 활동을 1회 쉴 수 있어요.',
    iconKey: 'pencil',
    iconBgClass: 'bg-[#FEF7E0]',
    iconTextClass: 'text-[#B45309]',
  },
  {
    id: 'coupon-snack',
    name: '간식',
    price: 6,
    description: '선생님이 준비한 달콤한 반 간식 1개를 받아요.',
    iconKey: 'cookie',
    iconBgClass: 'bg-[#FCEEF3]',
    iconTextClass: 'text-[#BE185D]',
  },
  {
    id: 'coupon-line-first',
    name: '줄서기',
    price: 6,
    description: '급식이나 이동 시간에 원하는 순서로 줄을 설 수 있어요.',
    iconKey: 'footprints',
    iconBgClass: 'bg-[#E6F7F7]',
    iconTextClass: 'text-[#0F766E]',
  },
  {
    id: 'coupon-lucky-draw',
    name: '뽑기판',
    price: 8,
    description: '두근두근 학급 행운 뽑기판에 1번 도전할 수 있어요.',
    iconKey: 'gift',
    iconBgClass: 'bg-[#FDECEC]',
    iconTextClass: 'text-[#B91C1C]',
  },
  {
    id: 'coupon-favorite-seat',
    name: '원하는 자리',
    price: 8,
    description: '일주일 동안 교실에서 원하는 자리를 먼저 고를 수 있어요.',
    iconKey: 'armchair',
    iconBgClass: 'bg-[#EEF2FF]',
    iconTextClass: 'text-[#4338CA]',
  },
];

export const MOOD_OPTIONS: MoodOption[] = [
  { id: 'happy', emoji: '😊', label: '행복해요' },
  { id: 'excited', emoji: '🤩', label: '신나요' },
  { id: 'calm', emoji: '😌', label: '편안해요' },
  { id: 'sleepy', emoji: '😴', label: '졸려요' },
  { id: 'okay', emoji: '😐', label: '그냥 그래요' },
  { id: 'sad', emoji: '😢', label: '속상해요' },
  { id: 'angry', emoji: '😠', label: '화나요' },
  { id: 'worried', emoji: '😟', label: '걱정돼요' },
];

export const ADDABLE_MOOD_PRESETS: AddableMoodPreset[] = [
  { id: 'preset-thrilled', emoji: '🥳', label: '설레요', category: '기쁨·신남' },
  { id: 'preset-grateful', emoji: '🥰', label: '감사해요', category: '기쁨·신남' },
  { id: 'preset-confident', emoji: '😎', label: '자신감 넘쳐요', category: '기쁨·신남' },
  { id: 'preset-warm', emoji: '🤗', label: '따뜻해요', category: '기쁨·신남' },
  { id: 'preset-funny', emoji: '😆', label: '웃겨요', category: '기쁨·신남' },
  { id: 'preset-energetic', emoji: '💪', label: '힘이 나요', category: '기쁨·신남' },

  { id: 'preset-curious', emoji: '🤔', label: '궁금해요', category: '차분·궁금' },
  { id: 'preset-focused', emoji: '🤓', label: '집중돼요', category: '차분·궁금' },
  { id: 'preset-proud', emoji: '😇', label: '뿌듯해요', category: '차분·궁금' },
  { id: 'preset-cheering', emoji: '🫶', label: '응원해요', category: '차분·궁금' },

  { id: 'preset-yawn', emoji: '🥱', label: '피곤해요', category: '피곤·몸 상태' },
  { id: 'preset-sick', emoji: '🤒', label: '몸이 아파요', category: '피곤·몸 상태' },
  { id: 'preset-dizzy', emoji: '😵', label: '어지러워요', category: '피곤·몸 상태' },
  { id: 'preset-drained', emoji: '🫠', label: '지쳐요', category: '피곤·몸 상태' },

  { id: 'preset-hurt', emoji: '🥺', label: '서운해요', category: '서운·긴장' },
  { id: 'preset-shy', emoji: '😳', label: '부끄러워요', category: '서운·긴장' },
  { id: 'preset-nervous', emoji: '😰', label: '긴장돼요', category: '서운·긴장' },
  { id: 'preset-crying', emoji: '😭', label: '울고 싶어요', category: '서운·긴장' },
  { id: 'preset-unfair', emoji: '😤', label: '억울해요', category: '서운·긴장' },
  { id: 'preset-quiet', emoji: '😶', label: '말수가 적어요', category: '서운·긴장' },
];

export const COUNSELING_TOPICS: readonly CounselingTopic[] = [
  '친구 관계',
  '학업·진로',
  '마음·감정',
  '가족·가정',
  '학교생활',
  '기타',
] as const;

export function formatCounselingTopicLabel(
  topic: CounselingTopic,
  customTopic?: string
): string {
  const detail = customTopic?.trim();
  if (topic === '기타' && detail) {
    return `기타 (${detail})`;
  }
  return topic;
}

export function formatCounselingTargetLabel(target?: CounselingTarget): string {
  return target === 'wee' ? 'Wee클래스' : '담임 선생님';
}

export const COUNSELING_PREFERRED_TIMES = [
  '쉬는시간',
  '점심시간',
  '방과 후',
  '언제든 좋아요',
] as const;
