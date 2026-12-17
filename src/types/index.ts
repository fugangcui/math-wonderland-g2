export type MathBookId = '2A' | '2B' | '3A' | '3B' | '4A' | '4B' | '5A' | '5B' | '6A' | '6B';

export type UnitId = string;

export type OlympiadTopicId = string;

export type LabType =
  | 'base-ten'
  | 'ruler'
  | 'array-dot'
  | 'times-2to5-dots'
  | 'campus-map'
  | 'fair-share'
  | 'symmetry-huarong'
  | 'times-6to9-split'
  | 'cash-register'
  | 'balance-scale'
  | 'interval-saw'
  | 'equalize-blocks'
  | 'vertical-puzzle'
  | 'number-grid'
  | 'mult-table'
  | 'clock-time'
  | 'fraction-pie'
  | 'perimeter-area'
  | 'equation-balance'
  | 'concept-lab';

export type StageKind = 'learn' | 'practice' | 'challenge';

export interface ParentTip {
  textbookRef: string;
  keyConcept: string;
  commonPitfall: string;
  guidingQuestions: string[];
  realLifeGame: string;
}

export interface UnitMeta {
  id: UnitId;
  bookId?: MathBookId;
  order: number;
  title: string;
  subtitle: string;
  emoji: string;
  color: 'coral' | 'mint' | 'sun' | 'sky' | 'violet';
  bgClass: string;
  accentHex: string;
  textbookNew: string;
  textbookClassic: string;
  lessons: string[];
  skills: string[];
  labType: LabType;
  labTitle: string;
  labDesc: string;
  treasureIds: string[];
  parentGuide: ParentTip;
}

export interface OlympiadHallMeta {
  id: OlympiadTopicId;
  bookId?: MathBookId;
  title: string;
  subtitle: string;
  emoji: string;
  color: 'coral' | 'mint' | 'sun' | 'sky' | 'violet';
  linkedUnit: string;
  labType: LabType;
  treasureId: string;
  coreIdea: string;
  parentGuide: ParentTip;
}

export interface MathBookInfo {
  id: MathBookId;
  grade: 2 | 3 | 4 | 5 | 6;
  semester: '上册' | '下册';
  label: string;
  shortLabel: string;
  edition: string;
  tagline: string;
  units: UnitMeta[];
  olympiadHalls: OlympiadHallMeta[];
}

export type QuestionInteraction =
  | { kind: 'choice'; options: string[] }
  | {
      kind: 'number-input';
      unit?: string;
      placeholder?: string;
      allowDecimal?: boolean;
      allowNegative?: boolean;
      allowFraction?: boolean;
    }
  | { kind: 'ruler-measure'; objectName: string; objectEmoji: string; startCm: number; lengthCm: number; brokenRuler?: boolean }
  | { kind: 'cash-pay'; itemName: string; itemEmoji: string; targetJiao: number; mode: 'pay' | 'change'; paidJiao?: number }
  | { kind: 'array-build'; targetRows: number; targetCols: number; allowTranspose?: boolean; itemEmoji: string }
  | { kind: 'fair-share'; total: number; groups: number; itemEmoji: string; itemName: string }
  | { kind: 'campus-walk'; start: [number, number]; target: [number, number]; targetName: string; targetEmoji: string; instructions: string }
  | { kind: 'equalize-move'; topCount: number; bottomCount: number; topLabel: string; bottomLabel: string }
  | { kind: 'vertical-fill'; op: '+' | '-'; top: [number | null, number | null]; bottom: [number | null, number | null]; result: [number | null, number | null]; answers: Record<string, number> }
  | { kind: 'number-grid-tri'; targetSum: number; given: (number | null)[]; pool: number[] };

export interface VisualDiagram {
  type:
    | 'vertical-calc'
    | 'dot-array'
    | 'dot-split'
    | 'ruler-static'
    | 'balance'
    | 'interval-saw'
    | 'interval-trees'
    | 'queue'
    | 'equalize-bars'
    | 'symmetry-card'
    | 'overlap-bars'
    | 'coins-display'
    | 'direction-compass'
    | 'multiples-animals';
  data: Record<string, unknown>;
}

export interface MathQuestion {
  id: string;
  unitId: UnitId;
  olympiadTopic?: OlympiadTopicId;
  stage: StageKind;
  tag: string;
  prompt: string;
  speechText?: string;
  interaction: QuestionInteraction;
  answer: string;
  acceptableAnswers?: string[];
  visual?: VisualDiagram;
  hints: [string, string, string]; // 3-tier Socratic hints
  explanation: string;
  parentNote: string;
  sourceMistakeId?: string;
}

export interface MistakeRecord {
  id: string;
  bookId?: MathBookId;
  unitId: UnitId;
  olympiadTopic?: OlympiadTopicId;
  tag: string;
  prompt: string;
  wrongAnswer: string;
  correctAnswer: string;
  explanation: string;
  parentNote: string;
  questionSnapshot?: MathQuestion;
  timestamp: number;
  resolved: boolean;
}

export interface StageProgress {
  completed: boolean;
  bestStars: number; // 0-3
  attempts: number;
  lastPlayed: number;
}

export interface ChildProfile {
  id: string;
  name: string;
  avatar: string;
  favoriteCatId?: string;
  activeBookId?: MathBookId;
  dailyQuestionCount?: number; // 0..20 independent daily warm-up count
  stageQuestionCount?: number; // 3..12 per-stage question count
  skippedUnits?: string[]; // Units marked "已掌握·不用练"
  skippedUnitsUpdatedAt?: string;
  createdAt: number;
  stars: number;
  streakDays: number;
  lastActiveDate: string; // YYYY-MM-DD
  dailyCompletedDate: string | null;
  unlockedTreasures: string[];
  stageProgress: Record<string, StageProgress>; // key: `${unitId}:${stage}` or `olympiad:${topic}:${stage}`
  unitStats: Record<string, { correct: number; total: number; independent: number }>;
  mistakes: MistakeRecord[];
}

export interface AppSettings {
  soundEnabled: boolean;
  autoSpeak: boolean;
  autoSpeakMigratedV2?: boolean;
  parentMode: boolean;
  eyeCareMinutes: number; // 0 = off, default 20
}

export interface TreasureItem {
  id: string;
  name: string;
  emoji: string;
  unitLabel: string;
  rarity: 'common' | 'rare' | 'legendary';
  funFact: string;
  bgColor: string;
}
