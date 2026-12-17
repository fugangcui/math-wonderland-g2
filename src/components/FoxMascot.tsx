import React from 'react';

export type FoxMood = 'happy' | 'thinking' | 'cheer' | 'encourage' | 'teacher';

interface FoxMascotProps {
  mood?: FoxMood;
  size?: number;
  message?: string;
  className?: string;
}

export const FoxMascot: React.FC<FoxMascotProps> = ({ mood = 'happy', size = 86, message, className = '' }) => {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <div className="relative shrink-0 animate-float" style={{ width: size, height: size }}>
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
          {/* 背景暖光圈 */}
          <circle cx="60" cy="64" r="50" fill="#FFF1D6" stroke="#F6D59B" strokeWidth="3" />

          {/* 狐狸双耳 */}
          <polygon points="24,48 30,14 52,36" fill="#FF7A45" stroke="#C94B1E" strokeWidth="3" strokeLinejoin="round" />
          <polygon points="30,42 33,22 45,35" fill="#FFE0C2" />
          <polygon points="96,48 90,14 68,36" fill="#FF7A45" stroke="#C94B1E" strokeWidth="3" strokeLinejoin="round" />
          <polygon points="90,42 87,22 75,35" fill="#FFE0C2" />

          {/* 博士帽 (teacher / cheer) */}
          {mood === 'teacher' && (
            <g>
              <polygon points="60,8 28,22 60,34 92,22" fill="#533899" stroke="#36216B" strokeWidth="2.5" />
              <line x1="88" y1="23" x2="96" y2="38" stroke="#FFB703" strokeWidth="3" strokeLinecap="round" />
              <circle cx="96" cy="40" r="4" fill="#FFB703" />
            </g>
          )}

          {/* 狐狸圆脸 */}
          <ellipse cx="60" cy="68" rx="40" ry="34" fill="#FF7A45" stroke="#C94B1E" strokeWidth="3" />
          {/* 奶油色双颊 */}
          <path d="M 22 72 Q 36 58 60 72 Q 84 58 98 72 Q 92 98 60 100 Q 28 98 22 72 Z" fill="#FFF7EB" />

          {/* 眼睛表情 */}
          {mood === 'cheer' ? (
            <>
              <path d="M 38 62 Q 45 54 52 62" fill="none" stroke="#2D2A32" strokeWidth="4" strokeLinecap="round" />
              <path d="M 68 62 Q 75 54 82 62" fill="none" stroke="#2D2A32" strokeWidth="4" strokeLinecap="round" />
            </>
          ) : mood === 'thinking' ? (
            <>
              <circle cx="45" cy="60" r="5" fill="#2D2A32" />
              <circle cx="46.5" cy="58.5" r="1.8" fill="#FFF" />
              <circle cx="75" cy="58" r="5" fill="#2D2A32" />
              <circle cx="76.5" cy="56.5" r="1.8" fill="#FFF" />
              <path d="M 68 48 Q 76 44 83 48" fill="none" stroke="#8C3311" strokeWidth="2.5" strokeLinecap="round" />
            </>
          ) : (
            <>
              <circle cx="45" cy="61" r="5.2" fill="#2D2A32" />
              <circle cx="46.5" cy="59" r="2" fill="#FFF" />
              <circle cx="75" cy="61" r="5.2" fill="#2D2A32" />
              <circle cx="76.5" cy="59" r="2" fill="#FFF" />
            </>
          )}

          {/* 腮红 */}
          <ellipse cx="33" cy="73" rx="6" ry="3.5" fill="#FFA69E" opacity="0.7" />
          <ellipse cx="87" cy="73" rx="6" ry="3.5" fill="#FFA69E" opacity="0.7" />

          {/* 鼻子与嘴巴 */}
          <ellipse cx="60" cy="72" rx="5.5" ry="4" fill="#3D2622" />
          {mood === 'thinking' ? (
            <path d="M 55 83 Q 60 80 66 83" fill="none" stroke="#3D2622" strokeWidth="2.8" strokeLinecap="round" />
          ) : mood === 'encourage' ? (
            <path d="M 52 81 Q 60 87 68 81" fill="none" stroke="#3D2622" strokeWidth="2.8" strokeLinecap="round" />
          ) : (
            <path d="M 50 79 Q 60 90 70 79" fill="none" stroke="#3D2622" strokeWidth="3" strokeLinecap="round" />
          )}

          {/* 教师圆眼镜 */}
          {mood === 'teacher' && (
            <g stroke="#3D2622" strokeWidth="2.5" fill="none">
              <circle cx="45" cy="61" r="10" />
              <circle cx="75" cy="61" r="10" />
              <line x1="55" y1="61" x2="65" y2="61" />
            </g>
          )}
        </svg>
        {mood === 'cheer' && (
          <span className="absolute -top-1 -right-1 text-xl animate-bounce">✨</span>
        )}
      </div>

      {message && (
        <div className="relative bg-white border-2 border-[#F0D9B5] rounded-2xl px-4 py-2.5 shadow-sm max-w-md">
          <div className="text-sm sm:text-base font-bold text-[#3D3542] leading-relaxed">{message}</div>
        </div>
      )}
    </div>
  );
};
