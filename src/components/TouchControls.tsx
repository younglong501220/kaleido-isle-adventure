import React from 'react';
import { ArrowLeft, ArrowRight, ArrowUp, Zap, Heart } from 'lucide-react';
import { CharacterId } from '../types';
import { CHARACTERS } from '../levelData';

interface TouchControlsProps {
  activeCharId: CharacterId;
  onPressLeft: (active: boolean) => void;
  onPressRight: (active: boolean) => void;
  onPressJump: (active: boolean) => void;
  onPressSkill: () => void;
  onPressHug: () => void;
}

export const TouchControls: React.FC<TouchControlsProps> = ({
  activeCharId,
  onPressLeft,
  onPressRight,
  onPressJump,
  onPressSkill,
  onPressHug
}) => {
  const char = CHARACTERS[activeCharId];

  return (
    <div className="w-full px-4 py-2 flex items-center justify-between pointer-events-none select-none z-20">
      {/* 左右方向鍵 */}
      <div className="flex items-center gap-3 pointer-events-auto">
        <button
          type="button"
          onTouchStart={e => { e.preventDefault(); onPressLeft(true); }}
          onTouchEnd={e => { e.preventDefault(); onPressLeft(false); }}
          onMouseDown={() => onPressLeft(true)}
          onMouseUp={() => onPressLeft(false)}
          onMouseLeave={() => onPressLeft(false)}
          className="w-14 h-14 rounded-2xl bg-slate-900/80 active:bg-purple-700/80 border border-purple-500/40 text-purple-200 flex items-center justify-center shadow-lg active:scale-95 transition-transform"
          aria-label="往左移動"
        >
          <ArrowLeft className="w-7 h-7" />
        </button>

        <button
          type="button"
          onTouchStart={e => { e.preventDefault(); onPressRight(true); }}
          onTouchEnd={e => { e.preventDefault(); onPressRight(false); }}
          onMouseDown={() => onPressRight(true)}
          onMouseUp={() => onPressRight(false)}
          onMouseLeave={() => onPressRight(false)}
          className="w-14 h-14 rounded-2xl bg-slate-900/80 active:bg-purple-700/80 border border-purple-500/40 text-purple-200 flex items-center justify-center shadow-lg active:scale-95 transition-transform"
          aria-label="往右移動"
        >
          <ArrowRight className="w-7 h-7" />
        </button>
      </div>

      {/* 動作按鈕群 (跳躍、特殊技能、擁抱) */}
      <div className="flex items-center gap-2.5 pointer-events-auto">
        {/* 擁抱夥伴按鈕 */}
        <button
          type="button"
          onClick={onPressHug}
          className="w-11 h-11 rounded-full bg-pink-900/70 active:bg-pink-600 border border-pink-500/50 text-pink-200 flex items-center justify-center shadow-lg active:scale-90 transition-transform"
          aria-label="擁抱夥伴"
        >
          <Heart className="w-5 h-5 fill-current" />
        </button>

        {/* 技能按鈕 (唐老鴨羽毛衝刺等) */}
        <button
          type="button"
          onClick={onPressSkill}
          className="w-13 h-13 rounded-2xl bg-amber-900/70 active:bg-amber-600 border border-amber-500/50 text-amber-200 flex flex-col items-center justify-center shadow-lg active:scale-95 transition-transform"
          aria-label="特殊技能"
        >
          <Zap className="w-5 h-5 fill-current" />
          <span className="text-[9px] font-bold mt-0.5">技能</span>
        </button>

        {/* 跳躍按鈕 (A) */}
        <button
          type="button"
          onTouchStart={e => { e.preventDefault(); onPressJump(true); }}
          onTouchEnd={e => { e.preventDefault(); onPressJump(false); }}
          onMouseDown={() => onPressJump(true)}
          onMouseUp={() => onPressJump(false)}
          onMouseLeave={() => onPressJump(false)}
          className="w-16 h-16 rounded-2xl bg-purple-700/80 active:bg-purple-600 border-2 border-purple-400 text-white flex flex-col items-center justify-center shadow-[0_0_15px_rgba(168,85,247,0.4)] active:scale-95 transition-transform"
          aria-label="跳躍"
        >
          <ArrowUp className="w-7 h-7" />
          <span className="text-[10px] font-extrabold uppercase">跳躍</span>
        </button>
      </div>
    </div>
  );
};
