import React from 'react';
import { RefreshCw } from 'lucide-react';
import { getCatBuddyById } from '../data/cats';
import { sound } from '../utils/sound';

interface CatBuddyCardProps {
  catId?: string;
  size?: number;
  mood?: 'happy' | 'cheer' | 'thinking' | 'teacher';
  message?: string;
  onSwitchCat?: () => void;
  className?: string;
}

export const CatBuddyCard: React.FC<CatBuddyCardProps> = ({
  catId,
  size = 84,
  mood = 'happy',
  message,
  onSwitchCat,
  className = ''
}) => {
  const pet = getCatBuddyById(catId);
  const badge =
    mood === 'cheer' ? '✨' : mood === 'thinking' ? '💡' : mood === 'teacher' ? '📚' : pet.emoji;

  return (
    <div className={`flex items-center gap-3.5 ${className}`}>
      <div className="flex flex-col items-center gap-1.5 shrink-0">
        <div
          className={`relative rounded-3xl p-1 border-3 shadow-md ${pet.accentBg} ${pet.accentBorder} ${
            mood === 'cheer' ? 'animate-float' : ''
          }`}
          style={{ width: size + 10, height: size + 10 }}
        >
          <img
            src={`${import.meta.env.BASE_URL}${pet.photo}`}
            alt={`${pet.breedCn} ${pet.name}`}
            className="w-full h-full object-cover rounded-[19px] select-none"
          />
          <span
            className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-white border-2 border-[#EFE0C9] shadow-sm flex items-center justify-center text-sm"
            aria-hidden="true"
          >
            {badge}
          </span>
        </div>

        <div className="flex items-center gap-1">
          <span className={`text-[11px] font-black px-2 py-0.5 rounded-full whitespace-nowrap ${pet.accentBg} text-[#5C4938]`}>
            {pet.breedCn}·{pet.name}
          </span>
          {onSwitchCat && (
            <button
              type="button"
              onClick={() => {
                sound.pop();
                onSwitchCat();
              }}
              className="text-[11px] font-black px-2 py-0.5 rounded-full bg-white border border-[#E6D4BC] text-[#8A6D50] hover:bg-[#FFF5E6] inline-flex items-center gap-0.5 whitespace-nowrap"
              title="换一只同主题萌宠"
            >
              <RefreshCw className="w-3 h-3 shrink-0" />
              <span>换一只</span>
            </button>
          )}
        </div>
      </div>

      {message && (
        <div className="relative bg-white border-2 border-[#F0DEC4] rounded-2xl px-4 py-3 shadow-sm flex-1 min-w-0">
          <p className="text-sm sm:text-base font-bold text-[#3D3542] leading-relaxed">{message}</p>
        </div>
      )}
    </div>
  );
};
