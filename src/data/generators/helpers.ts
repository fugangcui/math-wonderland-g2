export function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function pick<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function shuffle<T>(arr: readonly T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function uid(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

/**
 * Build 4 unique numeric string options including the correct answer,
 * preferring realistic nearby distractors (e.g., forgetting carry/borrow).
 */
export function makeNumericOptions(answer: number, distractors: number[], minVal = 1, maxVal = 100): string[] {
  const set = new Set<number>([answer]);
  for (const d of distractors) {
    if (d !== answer && d >= minVal && d <= maxVal && Number.isInteger(d)) {
      set.add(d);
    }
    if (set.size >= 4) break;
  }
  let offset = 1;
  while (set.size < 4 && offset < 30) {
    if (answer + offset <= maxVal) set.add(answer + offset);
    if (set.size < 4 && answer - offset >= minVal) set.add(answer - offset);
    offset++;
  }
  return shuffle(Array.from(set).map(String));
}

export function formatMoneyJiao(jiao: number): string {
  const yuan = Math.floor(jiao / 10);
  const rem = jiao % 10;
  if (yuan === 0) return `${rem}角`;
  if (rem === 0) return `${yuan}元`;
  return `${yuan}元${rem}角`;
}

export const CN_DIGITS = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];

export function getTimesKoujue(a: number, b: number): string {
  const small = Math.min(a, b);
  const big = Math.max(a, b);
  const prod = small * big;
  const prodStr =
    prod < 10
      ? `得${CN_DIGITS[prod]}`
      : prod === 10
        ? '一十'
        : prod < 20
          ? `十${CN_DIGITS[prod % 10]}`
          : prod % 10 === 0
            ? `${CN_DIGITS[Math.floor(prod / 10)]}十`
            : `${CN_DIGITS[Math.floor(prod / 10)]}十${CN_DIGITS[prod % 10]}`;
  return `${CN_DIGITS[small]}${CN_DIGITS[big]}${prodStr}`;
}
