import { describe, expect, it } from 'vitest';
import { HUARONG_LEVELS, type HuarongBlock } from '../components/interactives/SymmetryHuarongLab';
import { CURRICULUM_UNITS, OLYMPIAD_HALLS } from '../data/curriculum';
import {
  buildMistakeRetryQuestions,
  generateDailyQuestions,
  generatePrintableWorksheet,
  generateStageQuestions
} from '../data/generators';
import { formatMoneyJiao, getTimesKoujue } from '../data/generators/helpers';
import { CAT_BUDDIES, PET_CATEGORIES } from '../data/cats';
import { ALL_MATH_UNITS, ALL_OLYMPIAD_HALLS, MATH_BOOKS } from '../data/mathBooks';
import { formatMathSpeechText } from '../utils/speech';
import type { MathQuestion, MistakeRecord } from '../types';

function assertQuestionValid(q: MathQuestion) {
  expect(q.id).toBeTruthy();
  expect(q.prompt.length).toBeGreaterThan(5);
  expect(q.answer).toBeTruthy();
  expect(q.hints).toHaveLength(3);
  q.hints.forEach((h) => expect(h.trim().length).toBeGreaterThan(2));
  expect(q.explanation.trim().length).toBeGreaterThan(4);
  expect(q.parentNote.trim().length).toBeGreaterThan(4);

  if (q.interaction.kind === 'choice') {
    expect(q.interaction.options.length).toBeGreaterThanOrEqual(2);
    const unique = new Set(q.interaction.options);
    expect(unique.size).toBe(q.interaction.options.length);
    expect(q.interaction.options).toContain(q.answer);
  }

  if (q.interaction.kind === 'number-input') {
    if (q.interaction.allowFraction && q.answer.includes('/')) {
      const [n, d] = q.answer.split('/').map(Number);
      expect(Number.isFinite(n) && Number.isFinite(d) && d > 0).toBe(true);
    } else {
      const val = Number(q.answer);
      expect(Number.isFinite(val)).toBe(true);
      if (!q.interaction.allowNegative) {
        expect(val).toBeGreaterThanOrEqual(0);
      }
    }
  }

  if (q.interaction.kind === 'fair-share') {
    const { total, groups } = q.interaction;
    expect(total % groups).toBe(0);
    expect(String(total / groups)).toBe(q.answer);
  }

  if (q.interaction.kind === 'equalize-move') {
    const { topCount, bottomCount } = q.interaction;
    expect(topCount).toBeGreaterThan(bottomCount);
    expect((topCount - bottomCount) % 2).toBe(0);
    const move = (topCount - bottomCount) / 2;
    expect(String(move)).toBe(q.answer);
    expect(topCount - move).toBe(bottomCount + move);
  }

  if (q.interaction.kind === 'vertical-fill') {
    const { op, top, bottom, result, answers } = q.interaction;
    const t0 = top[0] ?? answers['top-0'];
    const t1 = top[1] ?? answers['top-1'];
    const b0 = bottom[0] ?? answers['bottom-0'];
    const b1 = bottom[1] ?? answers['bottom-1'];
    const r0 = result[0] ?? answers['res-0'];
    const r1 = result[1] ?? answers['res-1'];
    const a = t0 * 10 + t1;
    const b = b0 * 10 + b1;
    const r = r0 * 10 + r1;
    expect(op === '+' ? a + b : a - b).toBe(r);
  }

  if (q.interaction.kind === 'number-grid-tri') {
    const sol = q.answer.split(',').map(Number);
    expect(sol).toHaveLength(6);
    const side1 = sol[0] + sol[1] + sol[2];
    const side2 = sol[2] + sol[3] + sol[4];
    const side3 = sol[4] + sol[5] + sol[0];
    expect(side1).toBe(q.interaction.targetSum);
    expect(side2).toBe(q.interaction.targetSum);
    expect(side3).toBe(q.interaction.targetSum);
  }

  if (q.interaction.kind === 'ruler-measure') {
    expect(String(q.interaction.lengthCm)).toBe(q.answer);
    expect(q.interaction.lengthCm).toBeGreaterThan(0);
  }
}

describe('Meow Math Wonderland (BNU Grades 2-6) - Full 10-Book Engine Verification', () => {
  it('covers all 10 BNU books from 2A to 6B with units and Olympiad halls', () => {
    expect(MATH_BOOKS.map((b) => b.id)).toEqual([
      '2A',
      '2B',
      '3A',
      '3B',
      '4A',
      '4B',
      '5A',
      '5B',
      '6A',
      '6B'
    ]);
    expect(ALL_MATH_UNITS.length).toBeGreaterThanOrEqual(70);
    expect(ALL_OLYMPIAD_HALLS.length).toBe(44);
  });

  it('formats Chinese multiplication rhymes accurately', () => {
    expect(getTimesKoujue(2, 3)).toBe('二三得六');
    expect(getTimesKoujue(2, 5)).toBe('二五一十');
    expect(getTimesKoujue(3, 4)).toBe('三四十二');
    expect(getTimesKoujue(4, 5)).toBe('四五二十');
    expect(getTimesKoujue(7, 8)).toBe('七八五十六');
    expect(getTimesKoujue(9, 9)).toBe('九九八十一');
  });

  it('formats RMB money in jiao accurately', () => {
    expect(formatMoneyJiao(5)).toBe('5角');
    expect(formatMoneyJiao(10)).toBe('1元');
    expect(formatMoneyJiao(65)).toBe('6元5角');
    expect(formatMoneyJiao(125)).toBe('12元5角');
  });

  it('validates all 9 Grade 2A units across practice and challenge (15 runs each)', () => {
    const standardUnits = CURRICULUM_UNITS.filter((u) => u.id !== 'olympiad');
    expect(standardUnits).toHaveLength(9);

    for (const unit of standardUnits) {
      for (const stage of ['practice', 'challenge'] as const) {
        for (let iter = 0; iter < 15; iter++) {
          const qs = generateStageQuestions(unit.id, stage);
          expect(qs.length).toBeGreaterThanOrEqual(3);
          qs.forEach(assertQuestionValid);
        }
      }
    }
  });

  it('validates ALL 2B~6B textbook units across practice and challenge (8 runs each)', () => {
    const upperUnits = ALL_MATH_UNITS.filter((u) => u.bookId !== '2A');
    expect(upperUnits.length).toBeGreaterThanOrEqual(61);

    for (const unit of upperUnits) {
      for (const stage of ['practice', 'challenge'] as const) {
        for (let iter = 0; iter < 8; iter++) {
          const qs = generateStageQuestions(unit.id, stage, undefined, 5);
          expect(qs).toHaveLength(5);
          qs.forEach(assertQuestionValid);
        }
      }
    }
  });

  it('validates ALL 44 Olympiad thinking halls across Grades 2~6 (8 runs each)', () => {
    expect(OLYMPIAD_HALLS).toHaveLength(8);
    expect(ALL_OLYMPIAD_HALLS).toHaveLength(44);
    for (const hall of ALL_OLYMPIAD_HALLS) {
      for (const stage of ['practice', 'challenge'] as const) {
        for (let iter = 0; iter < 8; iter++) {
          const qs = generateStageQuestions('olympiad', stage, hall.id, 4);
          expect(qs).toHaveLength(4);
          qs.forEach(assertQuestionValid);
        }
      }
    }
  });

  it('supports daily count = 0, skipped units exclusion, and printable worksheets for all 10 books', () => {
    expect(generateDailyQuestions('3A', 0)).toEqual([]);

    const book4A = MATH_BOOKS.find((b) => b.id === '4A')!;
    const skipFirstSix = book4A.units.slice(0, 6).map((u) => u.id);
    const allowedIds = new Set([...book4A.units.slice(6).map((u) => u.id), 'olympiad']);
    for (let i = 0; i < 6; i++) {
      const daily = generateDailyQuestions('4A', 5, skipFirstSix);
      expect(daily).toHaveLength(5);
      daily.forEach((q) => {
        assertQuestionValid(q);
        expect(allowedIds.has(q.unitId)).toBe(true);
      });
    }

    for (const book of MATH_BOOKS) {
      const daily = generateDailyQuestions(book.id, 5);
      expect(daily).toHaveLength(5);
      daily.forEach(assertQuestionValid);

      const sheet = generatePrintableWorksheet(undefined, book.id);
      expect(sheet.length).toBeGreaterThanOrEqual(5);
      sheet.forEach(assertQuestionValid);
    }
  });

  it('proves all 3 Huarong Dao levels are solvable via BFS and have zero overlapping initial blocks', () => {
    const solveMinSteps = (initial: HuarongBlock[], maxStates = 60000): number => {
      const encode = (bs: HuarongBlock[]) =>
        bs
          .map((b) => `${b.w}x${b.h}@${b.x},${b.y}`)
          .sort()
          .join('|');
      const isValid = (bs: HuarongBlock[]) => {
        const grid = Array.from({ length: 5 }, () => Array(4).fill(false));
        for (const b of bs) {
          if (b.x < 0 || b.y < 0 || b.x + b.w > 4 || b.y + b.h > 5) return false;
          for (let dy = 0; dy < b.h; dy++) {
            for (let dx = 0; dx < b.w; dx++) {
              if (grid[b.y + dy][b.x + dx]) return false;
              grid[b.y + dy][b.x + dx] = true;
            }
          }
        }
        return true;
      };

      expect(isValid(initial)).toBe(true);
      const visited = new Set<string>([encode(initial)]);
      const queue: { blocks: HuarongBlock[]; dist: number }[] = [{ blocks: initial, dist: 0 }];
      const dirs: [number, number][] = [
        [0, -1],
        [0, 1],
        [-1, 0],
        [1, 0]
      ];

      let head = 0;
      while (head < queue.length && visited.size < maxStates) {
        const { blocks, dist } = queue[head++];
        const cc = blocks.find((b) => b.isCaoCao)!;
        if (cc.x === 1 && cc.y === 3) return dist;

        for (let i = 0; i < blocks.length; i++) {
          for (const [dx, dy] of dirs) {
            const moved = blocks.map((b, idx) => (idx === i ? { ...b, x: b.x + dx, y: b.y + dy } : b));
            if (!isValid(moved)) continue;
            const key = encode(moved);
            if (!visited.has(key)) {
              visited.add(key);
              queue.push({ blocks: moved, dist: dist + 1 });
            }
          }
        }
      }
      return -1;
    };

    const stepsList = HUARONG_LEVELS.map((lv) => solveMinSteps(lv.blocks));
    expect(stepsList).toEqual([4, 11, 19]);
  });

  it('formats upper-grade math symbols and units cleanly for speech narration', () => {
    expect(formatMathSpeechText('面积 12cm²，体积 8dm³')).toContain('12平方厘米');
    expect(formatMathSpeechText('面积 12cm²，体积 8dm³')).toContain('8立方分米');
    expect(formatMathSpeechText('3/4 等于 75%')).toBe('4分之3 等于 百分之75');
    expect(formatMathSpeechText('π 取 3.14，温度为 -5℃，角度 90°')).toBe('派 取 3.14，温度为负5摄氏度，角度 90度');
    expect(formatMathSpeechText('比例 3:5，发车 08:15')).toBe('比例 3比5，发车 8点15分');
  });

  it('prioritizes weak units in daily warm-up and builds playable mistake retry questions', () => {
    const daily = generateDailyQuestions('6A', 5, [], ['6A-u1']);
    expect(daily).toHaveLength(5);
    expect(daily.some((q) => q.unitId === '6A-u1')).toBe(true);

    const sampleQ = generateStageQuestions('6A-u1', 'practice', undefined, 1)[0];
    const mistakes: MistakeRecord[] = [
      {
        id: 'm-snap',
        bookId: '6A',
        unitId: '6A-u1',
        tag: sampleQ.tag,
        prompt: sampleQ.prompt,
        wrongAnswer: '999',
        correctAnswer: sampleQ.answer,
        explanation: sampleQ.explanation,
        parentNote: sampleQ.parentNote,
        questionSnapshot: sampleQ,
        timestamp: Date.now(),
        resolved: false
      },
      {
        id: 'm-legacy',
        bookId: '4B',
        unitId: '4B-u1',
        tag: '小数加法',
        prompt: '计算 1.25 + 2.5 = ?',
        wrongAnswer: '3.3',
        correctAnswer: '3.75',
        explanation: '小数点对齐再相加',
        parentNote: '提醒孩子对齐十分位与百分位',
        timestamp: Date.now() - 1000,
        resolved: false
      }
    ];
    const retryQs = buildMistakeRetryQuestions(mistakes);
    expect(retryQs).toHaveLength(2);
    expect(retryQs[0].sourceMistakeId).toBe('m-snap');
    expect(retryQs[1].sourceMistakeId).toBe('m-legacy');
    retryQs.forEach(assertQuestionValid);
  });

  it('includes all 7 pet themes including sheep (lambs) with 27 real buddies', () => {
    expect(PET_CATEGORIES.map((c) => c.id)).toContain('sheep');
    expect(PET_CATEGORIES).toHaveLength(7);
    expect(CAT_BUDDIES).toHaveLength(27);
    expect(CAT_BUDDIES.filter((p) => p.category === 'sheep')).toHaveLength(2);
  });
});
