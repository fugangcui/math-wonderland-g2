import type { MathBookId, MathQuestion, MistakeRecord, OlympiadTopicId, StageKind, UnitId } from '../../types';
import { getMathBookById } from '../mathBooks';
import {
  generateGrade2BOlympiad,
  generateGrade2BUnit,
  generateGrade3AOlympiad,
  generateGrade3AUnit,
  generateGrade3BOlympiad,
  generateGrade3BUnit
} from './grade2B3';
import {
  generateGrade4AOlympiad,
  generateGrade4AUnit,
  generateGrade4BOlympiad,
  generateGrade4BUnit
} from './grade4';
import {
  generateGrade5AOlympiad,
  generateGrade5AUnit,
  generateGrade5BOlympiad,
  generateGrade5BUnit
} from './grade5';
import {
  generateGrade6AOlympiad,
  generateGrade6AUnit,
  generateGrade6BOlympiad,
  generateGrade6BUnit
} from './grade6';
import { pick, shuffle, uid } from './helpers';
import { generateOlympiadQuestions } from './olympiad';
import { generateUnit1Questions } from './unit1Addition';
import { generateUnit2Questions } from './unit2Measure';
import { generateUnit3Questions } from './unit3MultIntro';
import { generateUnit4Questions } from './unit4Times2to5';
import { generateUnit5Questions } from './unit5Direction';
import { generateUnit6Questions } from './unit6Division';
import { generateUnit7Questions } from './unit7Geometry';
import { generateUnit8Questions } from './unit8Times6to9';
import { generateUnit9Questions } from './unit9Shopping';

function dispatchOlympiad(topic: OlympiadTopicId, stage: StageKind): MathQuestion[] {
  if (topic.startsWith('2B-oly')) return generateGrade2BOlympiad(topic, stage);
  if (topic.startsWith('3A-oly')) return generateGrade3AOlympiad(topic, stage);
  if (topic.startsWith('3B-oly')) return generateGrade3BOlympiad(topic, stage);
  if (topic.startsWith('4A-oly')) return generateGrade4AOlympiad(topic, stage);
  if (topic.startsWith('4B-oly')) return generateGrade4BOlympiad(topic, stage);
  if (topic.startsWith('5A-oly')) return generateGrade5AOlympiad(topic, stage);
  if (topic.startsWith('5B-oly')) return generateGrade5BOlympiad(topic, stage);
  if (topic.startsWith('6A-oly')) return generateGrade6AOlympiad(topic, stage);
  if (topic.startsWith('6B-oly')) return generateGrade6BOlympiad(topic, stage);
  return generateOlympiadQuestions(topic, stage);
}

function generateRawStageQuestions(
  unitId: UnitId,
  stage: StageKind,
  olympiadTopic?: OlympiadTopicId
): MathQuestion[] {
  if (unitId === 'olympiad' || olympiadTopic) {
    return dispatchOlympiad(olympiadTopic ?? 'balance', stage);
  }

  switch (unitId) {
    case 'unit1-addsub':
      return generateUnit1Questions(stage);
    case 'unit2-measure':
      return generateUnit2Questions(stage);
    case 'unit3-mult-intro':
      return generateUnit3Questions(stage);
    case 'unit4-times-2to5':
      return generateUnit4Questions(stage);
    case 'unit5-direction':
      return generateUnit5Questions(stage);
    case 'unit6-division':
      return generateUnit6Questions(stage);
    case 'unit7-geometry':
      return generateUnit7Questions(stage);
    case 'unit8-times-6to9':
      return generateUnit8Questions(stage);
    case 'unit9-shopping':
      return generateUnit9Questions(stage);
  }

  if (unitId.startsWith('2B-')) return generateGrade2BUnit(unitId, stage);
  if (unitId.startsWith('3A-')) return generateGrade3AUnit(unitId, stage);
  if (unitId.startsWith('3B-')) return generateGrade3BUnit(unitId, stage);
  if (unitId.startsWith('4A-')) return generateGrade4AUnit(unitId, stage);
  if (unitId.startsWith('4B-')) return generateGrade4BUnit(unitId, stage);
  if (unitId.startsWith('5A-')) return generateGrade5AUnit(unitId, stage);
  if (unitId.startsWith('5B-')) return generateGrade5BUnit(unitId, stage);
  if (unitId.startsWith('6A-')) return generateGrade6AUnit(unitId, stage);
  if (unitId.startsWith('6B-')) return generateGrade6BUnit(unitId, stage);

  return generateUnit1Questions(stage);
}

export function generateStageQuestions(
  unitId: UnitId,
  stage: StageKind,
  olympiadTopic?: OlympiadTopicId,
  desiredCount?: number
): MathQuestion[] {
  const firstBatch = generateRawStageQuestions(unitId, stage, olympiadTopic);
  if (!desiredCount || desiredCount <= 0) return firstBatch;
  if (firstBatch.length >= desiredCount) return firstBatch.slice(0, desiredCount);

  const result = [...firstBatch];
  let guard = 0;
  while (result.length < desiredCount && guard < 4) {
    guard++;
    const extra = generateRawStageQuestions(unitId, stage, olympiadTopic);
    for (const q of extra) {
      if (result.length >= desiredCount) break;
      result.push(q);
    }
  }
  return result.slice(0, desiredCount);
}

/**
 * Daily warm-up tailored to active grade book (2A..6B), respecting dailyQuestionCount (0..20),
 * skipping "已掌握·不用练" units, and prioritizing weak units (unresolved mistakes / low accuracy).
 */
export function generateDailyQuestions(
  bookId: MathBookId = '2A',
  count = 5,
  skippedUnits: string[] = [],
  weakUnitIds: string[] = []
): MathQuestion[] {
  const safeCount = Math.max(0, Math.min(20, Math.floor(count)));
  if (safeCount === 0) return [];

  const book = getMathBookById(bookId);
  const skipSet = new Set(skippedUnits);
  const learnableUnits = book.units.filter((u) => !skipSet.has(u.id));
  const unitPool = learnableUnits.length > 0 ? learnableUnits : book.units;

  const picked: MathQuestion[] = [];
  const olySlots = safeCount >= 3 && book.olympiadHalls.length > 0 ? 1 : 0;
  const stdSlots = safeCount - olySlots;

  // Prioritize weak units for up to half of standard slots
  const weakSet = new Set(weakUnitIds);
  const weakPool = shuffle(unitPool.filter((u) => weakSet.has(u.id)));
  const freshPool = shuffle(unitPool.filter((u) => !weakSet.has(u.id)));
  const weakQuota = weakPool.length > 0 ? Math.min(weakPool.length, Math.max(1, Math.ceil(stdSlots / 2))) : 0;

  const orderedUnits = [
    ...weakPool.slice(0, weakQuota),
    ...freshPool,
    ...weakPool.slice(weakQuota)
  ];

  for (let i = 0; i < stdSlots; i++) {
    const u = orderedUnits[i % orderedUnits.length];
    const qs = generateRawStageQuestions(u.id, 'practice');
    if (qs.length > 0) picked.push(pick(qs));
  }

  for (let j = 0; j < olySlots; j++) {
    const hall = pick(book.olympiadHalls);
    const olyQs = generateRawStageQuestions('olympiad', 'practice', hall.id);
    if (olyQs.length > 0) picked.push(pick(olyQs));
  }

  return picked;
}

/**
 * Convert unresolved MistakeRecords into immediately playable retry questions.
 * Solving a retry question automatically marks the source mistake as resolved!
 */
export function buildMistakeRetryQuestions(mistakes: MistakeRecord[], limit = 10): MathQuestion[] {
  const unresolved = mistakes.filter((m) => !m.resolved).slice(0, limit);
  const out: MathQuestion[] = [];

  for (const m of unresolved) {
    if (m.questionSnapshot) {
      out.push({
        ...m.questionSnapshot,
        id: uid('retry'),
        sourceMistakeId: m.id
      });
      continue;
    }

    // Legacy mistake without snapshot: reconstruct clean playable question
    const ans = m.correctAnswer.trim();
    const isFrac = /^\d+\/\d+$/.test(ans);
    const isNum = !isFrac && Number.isFinite(Number(ans.replace(/−/g, '-')));

    if (isNum || isFrac) {
      out.push({
        id: uid('retry'),
        unitId: m.unitId,
        olympiadTopic: m.olympiadTopic,
        stage: 'practice',
        tag: `错题重练 · ${m.tag}`,
        prompt: m.prompt,
        interaction: {
          kind: 'number-input',
          allowDecimal: ans.includes('.'),
          allowNegative: ans.startsWith('-') || ans.startsWith('−'),
          allowFraction: isFrac
        },
        answer: ans.replace(/−/g, '-'),
        hints: [
          '再仔细读一遍题目里的关键数字和单位哦！',
          `上次答成了「${m.wrongAnswer}」，先检查一下哪里容易算错。`,
          m.explanation
        ],
        explanation: m.explanation,
        parentNote: m.parentNote,
        sourceMistakeId: m.id
      });
    } else {
      // Non-numeric legacy mistake: pick a fresh question from the same unit/hall and link it
      const pool = generateRawStageQuestions(m.unitId, 'practice', m.olympiadTopic);
      if (pool.length > 0) {
        out.push({
          ...pool[0],
          id: uid('retry'),
          tag: `同类错题重练 · ${m.tag}`,
          sourceMistakeId: m.id
        });
      }
    }
  }

  return out;
}

export function generatePrintableWorksheet(
  focusUnitId?: UnitId,
  bookId: MathBookId = '2A'
): MathQuestion[] {
  const textFriendly = (q: MathQuestion) =>
    q.interaction.kind === 'choice' || q.interaction.kind === 'number-input';

  const book = getMathBookById(bookId);
  const randomHall = pick(book.olympiadHalls);

  if (focusUnitId && focusUnitId !== 'olympiad') {
    const p1 = generateRawStageQuestions(focusUnitId, 'practice').filter(textFriendly);
    const p2 = generateRawStageQuestions(focusUnitId, 'challenge').filter(textFriendly);
    const oly = generateRawStageQuestions('olympiad', 'practice', randomHall.id).filter(textFriendly);
    return [...p1.slice(0, 3), ...p2.slice(0, 2), ...oly.slice(0, 1)];
  }

  const list: MathQuestion[] = [];
  for (const u of shuffle(book.units).slice(0, 5)) {
    const qs = generateRawStageQuestions(u.id, 'practice').filter(textFriendly);
    if (qs.length > 0) list.push(qs[0]);
  }
  const oly = generateRawStageQuestions('olympiad', 'practice', randomHall.id).filter(textFriendly);
  if (oly.length > 0) list.push(oly[0]);
  return list.slice(0, 6);
}
