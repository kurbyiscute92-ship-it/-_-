import type {
  AddableMoodPreset,
  CharacterTheme,
  CounselingTarget,
  CounselingTopic,
  CouponCatalogItem,
  MoodOption,
  Student,
  TeacherMorningGreetingItem,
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

export const TEACHER_MORNING_GREETINGS: readonly TeacherMorningGreetingItem[] = [
  { emoji: '🌞', message: '좋은 아침이에요! 오늘 하루도 반짝반짝 빛나는 우리 반 친구들을 응원해요.' },
  { emoji: '🌱', message: '어제보다 한 뼘 더 자란 오늘의 너를 만나서 정말 반가워요!' },
  { emoji: '🍀', message: '오늘 교실 문 앞에서 만난 모든 친구들에게 작은 행운이 찾아오길 바라요.' },
  { emoji: '☁️', message: '조금 졸리고 피곤한 아침이어도 괜찮아요. 천천히 기지개 켜며 시작해 보자!' },
  { emoji: '😊', message: '여러분의 환한 웃음이 우리 교실을 가장 따뜻하게 만든답니다. 오늘도 잘 지내 보자!' },
  { emoji: '🌈', message: '비가 온 뒤 무지개가 뜨듯, 속상한 일이 있어도 곧 좋은 일이 찾아올 거예요.' },
  { emoji: '🫶', message: '혼자 고민하지 말고 힘든 일이 있으면 언제든 선생님에게 살짝 이야기해 주세요.' },
  { emoji: '📖', message: '오늘 하루라는 새 공책이 열렸어요. 어떤 즐거운 이야기로 채워 볼까요?' },
  { emoji: '🌻', message: '해바라기처럼 밝고 씩씩하게! 오늘도 서로를 다정하게 바라보는 하루가 되어요.' },
  { emoji: '🎈', message: '설레는 마음도, 긴장되는 마음도 모두 소중한 오늘의 기분이에요. 솔직하게 들려주세요.' },
  { emoji: '🍵', message: '서두르지 않아도 괜찮아요. 오늘 내 속도대로 차근차근 걸어가 보자!' },
  { emoji: '✨', message: '여러분이 있어서 선생님은 매일 아침 교실에 오는 길이 참 행복해요.' },
  { emoji: '🐦', message: '아침 공기처럼 상쾌하게! 친구에게 건네는 다정한 인사 한마디로 하루를 열어 보아요.' },
  { emoji: '💪', message: '작은 일에도 최선을 다하는 우리 반 친구들이 선생님은 정말 자랑스러워요.' },
  { emoji: '🎨', message: '오늘은 어떤 색깔의 하루를 그려 볼까요? 기분 좋은 색으로 가득 채워 보아요.' },
  { emoji: '🌼', message: '길가에 핀 작은 꽃처럼, 오늘 하루 속에서도 작은 행복을 꼭 하나씩 발견해 보아요.' },
  { emoji: '🤝', message: '서로 도와주고 양보하는 따뜻한 마음이 우리 반의 가장 큰 보물이랍니다.' },
  { emoji: '🎵', message: '콧노래가 절로 나오는 신나는 하루가 되길 바라며, 선생님이 크게 응원할게요!' },
  { emoji: '🧁', message: '달콤한 간식처럼 기분 좋은 순간이 오늘 여러분에게도 꼭 찾아갈 거예요.' },
  { emoji: '🦋', message: '실수해도 괜찮아요! 우리는 매일 조금씩 배우고 자라나는 중이니까요.' },
  { emoji: '🌟', message: '각자 빛나는 모양은 달라도, 우리 반 친구들 모두가 저마다의 별처럼 소중해요.' },
  { emoji: '🧺', message: '마음속에 무거운 돌이 있다면 오늘 아침인사 바구니에 살짝 내려놓고 가세요.' },
  { emoji: '🚲', message: '페달을 밟을수록 바람이 시원해지듯, 오늘 수업도 한 걸음씩 재미있게 시작해 보아요.' },
  { emoji: '🧸', message: '포근하고 안심되는 교실이 될 수 있도록 선생님이 오늘도 곁에서 지켜볼게요.' },
  { emoji: '🍎', message: '아침밥 든든하게 먹고 왔나요? 오늘 하루도 건강하고 힘차게 보내자!' },
  { emoji: '🪴', message: '매일 물을 주면 쑥쑥 자라는 화분처럼, 오늘의 작은 노력이 큰 힘이 될 거예요.' },
  { emoji: '🕊️', message: '다투거나 오해가 생겼을 때는 고운 말로 먼저 마음을 전해 보는 용기를 내 보아요.' },
  { emoji: '🎒', message: '책가방은 가볍게, 마음속 기대는 가득 채우고 즐거운 하루를 시작해 볼까요?' },
  { emoji: '🌙', message: '어젯밤 좋은 꿈 꾸었나요? 오늘 학교에서도 꿈처럼 멋진 시간 만들어 보자!' },
  { emoji: '💌', message: '여러분이 남겨 주는 아침인사 한 줄이 선생님에게는 가장 큰 선물이에요.' },
  { emoji: '🏃', message: '쉬는시간에는 신나게 웃고, 수업시간에는 집중하는 멋진 우리 반 오늘도 파이팅!' },
  { emoji: '🍓', message: '오늘 급식처럼 맛있고 알찬 하루가 여러분을 기다리고 있어요. 기대해도 좋아요!' },
  { emoji: '🌊', message: '마음이 잔잔한 날도, 출렁이는 날도 선생님은 언제나 여러분 편이에요.' },
  { emoji: '🪁', message: '바람을 타고 높이 날아오르는 연처럼 오늘 여러분의 생각도 멋지게 펼쳐 보아요.' },
  { emoji: '📚', message: '궁금한 게 있다면 부끄러워하지 말고 손 번쩍! 질문하는 친구가 가장 멋져요.' },
  { emoji: '🌷', message: '오늘 하루 끝에서 "참 괜찮은 하루였어!" 하고 웃을 수 있도록 함께 만들어 보아요.' },
] as const;

export function getDailyTeacherGreeting(isoDate: string): TeacherMorningGreetingItem {
  let hash = 2166136261;
  for (let i = 0; i < isoDate.length; i += 1) {
    hash ^= isoDate.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const index = (hash >>> 0) % TEACHER_MORNING_GREETINGS.length;
  return TEACHER_MORNING_GREETINGS[index] ?? TEACHER_MORNING_GREETINGS[0];
}

