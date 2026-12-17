// Web Speech API gentle Mandarin voice narrator for Grade 2 kids
class SpeechEngine {
  public speak(text: string) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const cleaned = text
        .replace(/×/g, '乘')
        .replace(/÷/g, '除以')
        .replace(/＝|=/g, '等于')
        .replace(/□/g, '方框')
        .replace(/△/g, '三角形')
        .replace(/○/g, '圆圈')
        .replace(/☆/g, '五角星')
        .replace(/cm/gi, '厘米')
        .replace(/(\d+)m\b/gi, '$1米');
      const utter = new SpeechSynthesisUtterance(cleaned);
      utter.lang = 'zh-CN';
      utter.rate = 0.92;
      utter.pitch = 1.08;
      const voices = window.speechSynthesis.getVoices();
      const zhVoice =
        voices.find((v) => v.lang.toLowerCase().includes('zh-cn') && (v.name.includes('Ting') || v.name.includes('Xiaoxiao') || v.name.includes('Meijia'))) ||
        voices.find((v) => v.lang.toLowerCase().startsWith('zh'));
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
