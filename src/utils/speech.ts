// Web Speech API gentle Mandarin voice narrator for Grades 2-6 math

export function formatMathSpeechText(text: string): string {
  return (
    text
      // Area & volume units before generic unit conversion
      .replace(/km²/gi, '平方千米')
      .replace(/dm²/gi, '平方分米')
      .replace(/cm²/gi, '平方厘米')
      .replace(/mm²/gi, '平方毫米')
      .replace(/m²/gi, '平方米')
      .replace(/dm³/gi, '立方分米')
      .replace(/cm³/gi, '立方厘米')
      .replace(/m³/gi, '立方米')
      .replace(/²/g, '的平方')
      .replace(/³/g, '的立方')
      // Percentages (e.g., 25% -> 百分之25)
      .replace(/(\d+(?:\.\d+)?)\s*%/g, '百分之$1')
      // Fractions (e.g., 3/4 -> 4分之3)
      .replace(/(\d+)\s*\/\s*(\d+)/g, '$2分之$1')
      // Clock times (e.g., 08:15 or 14:30 -> 8点15分) vs ratios (e.g., 3:4 -> 3比4)
      .replace(/\b0?(\d|1\d|2[0-3]):([0-5]\d)\b/g, (_m, h: string, min: string) => {
        const hh = Number(h);
        const mm = Number(min);
        return mm === 0 ? `${hh}点整` : `${hh}点${mm}分`;
      })
      .replace(/(\d+(?:\.\d+)?)\s*:\s*(\d+(?:\.\d+)?)/g, '$1比$2')
      // Negative numbers at start or after Chinese/punctuation/space
      .replace(/(^|[\s，。、；：（(为是比达降到零])\s*[-−](\d+(?:\.\d+)?)/g, '$1负$2')
      // Math operators & symbols
      .replace(/π/g, '派')
      .replace(/℃/g, '摄氏度')
      .replace(/°/g, '度')
      .replace(/≈/g, '约等于')
      .replace(/≥/g, '大于等于')
      .replace(/≤/g, '小于等于')
      .replace(/≠/g, '不等于')
      .replace(/×/g, '乘')
      .replace(/÷/g, '除以')
      .replace(/−/g, '减')
      .replace(/＝|=/g, '等于')
      .replace(/□/g, '方框')
      .replace(/△/g, '三角形')
      .replace(/○/g, '圆圈')
      .replace(/☆/g, '五角星')
      // Measurement units (adjacent to numbers or spaces)
      .replace(/(\d)\s*km\b/gi, '$1千米')
      .replace(/(\d)\s*dm\b/gi, '$1分米')
      .replace(/(\d)\s*cm\b/gi, '$1厘米')
      .replace(/(\d)\s*mm\b/gi, '$1毫米')
      .replace(/(\d)\s*kg\b/gi, '$1千克')
      .replace(/(\d)\s*mL\b/g, '$1毫升')
      .replace(/(\d)\s*ml\b/g, '$1毫升')
      .replace(/(\d)\s*L\b/g, '$1升')
      .replace(/(\d)\s*g\b/gi, '$1克')
      .replace(/(\d)\s*t\b/gi, '$1吨')
      .replace(/(\d)\s*m\b/gi, '$1米')
      .replace(/\bcm\b/gi, '厘米')
      .replace(/\bdm\b/gi, '分米')
      .replace(/\bkm\b/gi, '千米')
  );
}

class SpeechEngine {
  public speak(text: string) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const cleaned = formatMathSpeechText(text);
      const utter = new SpeechSynthesisUtterance(cleaned);
      utter.lang = 'zh-CN';
      utter.rate = 0.92;
      utter.pitch = 1.08;
      const voices = window.speechSynthesis.getVoices();
      const zhVoice =
        voices.find(
          (v) =>
            v.lang.toLowerCase().includes('zh-cn') &&
            (v.name.includes('Ting') || v.name.includes('Xiaoxiao') || v.name.includes('Meijia'))
        ) || voices.find((v) => v.lang.toLowerCase().startsWith('zh'));
      if (zhVoice) utter.voice = zhVoice;
      window.speechSynthesis.speak(utter);
    } catch {
      // Gracefully ignore speech synthesis errors in restricted environments
    }
  }

  public stop() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
    } catch {
      // no-op
    }
  }
}

export const speech = new SpeechEngine();
