import type { MathQuestion, OlympiadTopicId, StageKind, UnitId } from '../../types';
import { OLYMPIAD_HALLS } from '../curriculum';
import { pick, shuffle } from './helpers';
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

export function generateStageQuestions(
  unitId: UnitId,
  stage: StageKind,
  olympiadTopic?: OlympiadTopicId
): MathQuestion[] {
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
    case 'olympiad':
      return generateOlympiadQuestions(olympiadTopic ?? 'balance', stage);
  }
}

/**
 * Daily 3-minute warm-up: 4 fun textbook questions across units + 1 Olympiad thinking puzzle
 */
export function generateDailyQuestions(): MathQuestion[] {
  const poolUnits: UnitId[] = shuffle<UnitId>([
    'unit1-addsub',
    'unit2-measure',
    'unit3-mult-intro',
    'unit4-times-2to5',
    'unit5-direction',
    'unit6-division',
    'unit7-geometry',
    'unit8-times-6to9',
    'unit9-shopping'
  ]).slice(0, 4);

  const picked: MathQuestion[] = [];
  for (const u of poolUnits) {
    const qs = generateStageQuestions(u, 'practice');
    // Pick a varied question (prefer choice or number-input or interactive)
    picked.push(pick(qs));
  }

  const randomHall = pick(OLYMPIAD_HALLS);
  const olyQs = generateOlympiadQuestions(randomHall.id, 'practice');
  picked.push(pick(olyQs));
  return picked;
}

/**
 * Generate a printable A4 paper practice sheet (6 well-curated text/diagram friendly questions + 1 Olympiad brain teaser)
 */
export function generatePrintableWorksheet(focusUnitId?: UnitId): MathQuestion[] {
  const textFriendly = (q: MathQuestion) =>
    q.interaction.kind === 'choice' || q.interaction.kind === 'number-input';

  if (focusUnitId && focusUnitId !== 'olympiad') {
    const p1 = generateStageQuestions(focusUnitId, 'practice').filter(textFriendly);
    const p2 = generateStageQuestions(focusUnitId, 'challenge').filter(textFriendly);
    const oly = generateOlympiadQuestions(pick(OLYMPIAD_HALLS).id, 'practice').filter(textFriendly);
    return [...p1.slice(0, 3), ...p2.slice(0, 2), ...oly.slice(0, 1)];
  }

  const units: UnitId[] = [
    'unit1-addsub',
    'unit2-measure',
    'unit4-times-2to5',
    'unit6-division',
    'unit8-times-6to9',
    'unit9-shopping'
  ];
  const list: MathQuestion[] = [];
  for (const u of units) {
    const qs = generateStageQuestions(u, 'practice').filter(textFriendly);
    if (qs.length > 0) list.push(qs[0]);
  }
  const oly = generateOlympiadQuestions(pick(OLYMPIAD_HALLS).id, 'practice').filter(textFriendly);
  if (oly.length > 0) list.push(oly[0]);
  return list.slice(0, 6);
}
