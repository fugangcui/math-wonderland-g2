import React, { useEffect } from 'react';
import { Delete } from 'lucide-react';
import { sound } from '../utils/sound';

interface TouchNumPadProps {
  value: string;
  onChange: (next: string) => void;
  onSubmit: () => void;
  unit?: string;
  label?: string;
  maxLength?: number;
  allowDecimal?: boolean;
  allowNegative?: boolean;
  allowFraction?: boolean;
  disabled?: boolean;
}

export const TouchNumPad: React.FC<TouchNumPadProps> = ({
  value,
  onChange,
  onSubmit,
  unit,
  label,
  maxLength = 8,
  allowDecimal = false,
  allowNegative = false,
  allowFraction = false,
  disabled = false
}) => {
  const pushChar = (ch: string) => {
    if (disabled || value.length >= maxLength) return;
    if (ch === '.') {
      if (!allowDecimal || value.includes('.') || value.includes('/')) return;
      sound.click();
      onChange(value === '' || value === '-' ? `${value}0.` : `${value}.`);
      return;
    }
    if (ch === '-') {
      if (!allowNegative) return;
      sound.click();
      if (value.startsWith('-')) onChange(value.slice(1));
      else onChange(`-${value}`);
      return;
    }
    if (ch === '/') {
      if (!allowFraction || value === '' || value.includes('/') || value.includes('.')) return;
      sound.click();
      onChange(`${value}/`);
      return;
    }
    sound.click();
    if (value === '0') onChange(ch);
    else if (value === '-0') onChange(`-${ch}`);
    else onChange(value + ch);
  };

  const backspace = () => {
    if (disabled || !value) return;
    sound.click();
    onChange(value.slice(0, -1));
  };

  useEffect(() => {
    if (disabled) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (/^[0-9]$/.test(e.key)) {
        e.preventDefault();
        pushChar(e.key);
      } else if (e.key === '.' && allowDecimal) {
        e.preventDefault();
        pushChar('.');
      } else if (e.key === '-' && allowNegative) {
        e.preventDefault();
        pushChar('-');
      } else if (e.key === '/' && allowFraction) {
        e.preventDefault();
        pushChar('/');
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        backspace();
      } else if (e.key === 'Enter' && value.trim()) {
        e.preventDefault();
        onSubmit();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, disabled, maxLength, allowDecimal, allowNegative, allowFraction, onChange, onSubmit]);

  const hasExtras = allowDecimal || allowNegative || allowFraction;

  return (
    <div className="w-full max-w-sm mx-auto space-y-3 select-none">
      {/* 答案显示槽 */}
      <div className="flex items-center justify-center gap-2.5">
        {label && <span className="font-black text-sm sm:text-base text-[#2D2A32] whitespace-nowrap">{label}</span>}
        <div
          className={`min-w-[120px] h-14 px-4 rounded-2xl border-3 flex items-center justify-center text-2xl sm:text-3xl font-black transition-all ${
            value
              ? 'bg-[#FFF9EC] border-[#FF7A59] text-[#D94C2C] shadow-inner'
              : 'bg-[#FFFDF8] border-dashed border-[#D8C6AE] text-[#C4B7A6]'
          }`}
        >
          {value || '?'}
        </div>
        {unit && <span className="font-black text-base sm:text-lg text-[#635D6B] whitespace-nowrap">{unit}</span>}
      </div>

      {/* 手机/iPad 防误触数字盘 */}
      <div className="bg-[#FFF6E8] p-2.5 sm:p-3 rounded-2xl border-2 border-[#EFE0C9] space-y-2">
        {hasExtras && (
          <div className="flex items-center justify-center gap-2">
            {allowDecimal && (
              <button
                type="button"
                disabled={disabled}
                onClick={() => pushChar('.')}
                className="flex-1 toy-btn toy-btn-cream h-10 rounded-xl text-base font-black text-[#2D2A32] whitespace-nowrap"
              >
                小数点 .
              </button>
            )}
            {allowNegative && (
              <button
                type="button"
                disabled={disabled}
                onClick={() => pushChar('-')}
                className="flex-1 toy-btn toy-btn-cream h-10 rounded-xl text-base font-black text-[#2D2A32] whitespace-nowrap"
              >
                负号 −
              </button>
            )}
            {allowFraction && (
              <button
                type="button"
                disabled={disabled}
                onClick={() => pushChar('/')}
                className="flex-1 toy-btn toy-btn-cream h-10 rounded-xl text-base font-black text-[#2D2A32] whitespace-nowrap"
              >
                分数线 /
              </button>
            )}
          </div>
        )}

        <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((d) => (
            <button
              key={d}
              type="button"
              disabled={disabled}
              onClick={() => pushChar(d)}
              className="toy-btn toy-btn-cream h-12 sm:h-14 rounded-xl text-2xl font-black text-[#2D2A32] hover:bg-[#FFF0D4] active:bg-[#FFE3B8]"
            >
              {d}
            </button>
          ))}

          <button
            type="button"
            disabled={disabled || !value}
            onClick={backspace}
            className="toy-btn bg-[#FFE8DC] border-2 border-[#F5C5B2] text-[#C93B1B] h-12 sm:h-14 rounded-xl font-black flex items-center justify-center gap-1 text-sm whitespace-nowrap disabled:opacity-35 shadow-[0_4px_0_#E8B39E]"
            aria-label="退格删除"
          >
            <Delete className="w-5 h-5 shrink-0" />
            <span>退格</span>
          </button>

          <button
            type="button"
            disabled={disabled}
            onClick={() => pushChar('0')}
            className="toy-btn toy-btn-cream h-12 sm:h-14 rounded-xl text-2xl font-black text-[#2D2A32] hover:bg-[#FFF0D4]"
          >
            0
          </button>

          <button
            type="button"
            disabled={disabled || !value.trim()}
            onClick={() => {
              if (value.trim()) onSubmit();
            }}
            className="toy-btn toy-btn-coral h-12 sm:h-14 rounded-xl font-black text-base sm:text-lg whitespace-nowrap disabled:opacity-35"
          >
            确认 ✓
          </button>
        </div>
      </div>
    </div>
  );
};
