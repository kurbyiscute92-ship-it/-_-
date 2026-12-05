export type ViewMode = 'teacher' | 'student';
export type TeacherTab = 'care' | 'coupons' | 'settings';

export type CharacterId = 'squirrel' | 'cat' | 'bear' | 'puppy';

export type CouponIconKey =
  | 'music'
  | 'notebook'
  | 'book'
  | 'briefcase'
  | 'pencil'
  | 'cookie'
  | 'footprints'
  | 'gift'
  | 'armchair';

export interface CharacterTheme {
  id: CharacterId;
  label: string;
  pngSrc: string | null;
  avatarBg: string;
  avatarBorder: string;
  accentText: string;
  selectedRing: string;
}

export interface OwnedCoupon {
  instanceId: string;
  couponId: string;
  name: string;
  price: number;
  iconKey: CouponIconKey;
  purchasedAt: string;
  status: 'unused' | 'used';
  usedAt?: string;
}

export interface CouponCatalogItem {
  id: string;
  name: string;
  price: number;
  description: string;
  iconKey: CouponIconKey;
  iconBgClass: string;
  iconTextClass: string;
}

export interface PurchaseHistoryRecord {
  id: string;
  action: 'purchase' | 'use' | 'refund';
  studentId: string;
  studentName: string;
  couponName: string;
  price: number;
  timestamp: string;
}

export interface Student {
  id: string;
  name: string;
  number: number;
  character: CharacterTheme;
  balance: number;
  coupons: OwnedCoupon[];
}

export type MoodId = string;

export type MoodPresetCategory = '기쁨·신남' | '차분·궁금' | '피곤·몸 상태' | '서운·긴장';

export interface MoodOption {
  id: MoodId;
  emoji: string;
  label: string;
  isCustom?: boolean;
}

export interface AddableMoodPreset {
  id: string;
  emoji: string;
  label: string;
  category: MoodPresetCategory;
}

export interface MorningMoodItem {
  id: MoodId;
  emoji: string;
  label: string;
}

export interface TeacherMorningGreetingItem {
  emoji: string;
  message: string;
}

export interface MorningGreeting {
  id: string;
  studentId: string;
  studentName: string;
  date: string; // YYYY-MM-DD
  moodId: MoodId;
  moodEmoji: string;
  moodLabel: string;
  moods: MorningMoodItem[];
  reason: string;
  messageToTeacher: string;
  createdAt: string;
  teacherChecked: boolean;
  teacherReply?: string;
}

export type CounselingTarget = 'teacher' | 'wee';

export type CounselingTopic =
  | '친구 관계'
  | '학업·진로'
  | '마음·감정'
  | '가족·가정'
  | '학교생활'
  | '기타'
  | '친구 고민'
  | '공부·숙제'
  | '마음 이야기';

export type CounselingStatus = 'pending' | 'confirmed' | 'completed';

export interface CounselingRequest {
  id: string;
  studentId: string;
  studentName: string;
  target: CounselingTarget;
  topic: CounselingTopic;
  customTopic?: string;
  preferredTime: string;
  scheduledDate: string; // YYYY-MM-DD
  message: string;
  createdAt: string;
  status: CounselingStatus;
  completedAt?: string;
  teacherReply?: string;
  teacherReplyAt?: string;
  forwardedToWee?: boolean;
  forwardedAt?: string;
}

export interface FeedbackNotice {
  id: number;
  type: 'success' | 'warning' | 'info';
  message: string;
}
