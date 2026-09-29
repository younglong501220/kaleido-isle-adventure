import React from 'react';
import { Trophy, Clock, Sparkles, BookOpen, RotateCcw, Heart } from 'lucide-react';
import { CharacterId, GameStats } from '../types';
import { CHARACTERS } from '../levelData';

interface VictoryModalProps {
  isOpen: boolean;
  stats: GameStats;
  onRestart: () => void;
}

export const VictoryModal: React.FC<VictoryModalProps> = ({
  isOpen,
  stats,
  onRestart
}) => {
  if (!isOpen) return null;

  // 找出遊玩最久的 MVP 角色
  let mvpChar: CharacterId = 'mickey';
  let maxTime = -1;
  (Object.keys(stats.characterPlayTime) as CharacterId[]).forEach(id => {
    if (stats.characterPlayTime[id] > maxTime) {
      maxTime = stats.characterPlayTime[id];
      mvpChar = id;
    }
  });

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}分 ${s}秒`;
  };

  const mvp = CHARACTERS[mvpChar];

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 select-none animate-in fade-in duration-300">
      <div className="bg-slate-900 border-2 border-amber-400/80 rounded-3xl max-w-lg w-full p-6 md:p-8 text-center text-slate-100 shadow-[0_0_50px_rgba(251,191,36,0.3)] relative">
        {/* 獎盃大圖標 */}
        <div className="w-20 h-20 mx-auto -mt-16 rounded-full bg-gradient-to-br from-amber-300 to-yellow-600 border-4 border-slate-900 flex items-center justify-center shadow-xl text-3xl">
          🏆
        </div>

        <h2 className="text-2xl md:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-pink-300 to-purple-300 mt-4 font-['Fredoka',sans-serif]">
          莫諾斯島的危機解除了！
        </h2>
        <p className="text-xs md:text-sm text-purple-200/90 mt-1 max-w-md mx-auto">
          米奇、米妮、唐老鴨與高飛成功將三本魔法書帶回大聖殿，莫諾斯島再次重現燦爛光輝！
        </p>

        {/* 本次冒險 MVP */}
        <div className="my-5 p-3.5 rounded-2xl bg-purple-950/70 border border-purple-800/80 flex items-center justify-center gap-3">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shadow-md shrink-0"
            style={{ backgroundColor: `${mvp.color}35`, border: `2px solid ${mvp.color}` }}
          >
            {mvp.avatarIcon}
          </div>
          <div className="text-left">
            <span className="text-[11px] text-amber-300 font-semibold block">★ 本局冒險 MVP</span>
            <span className="font-bold text-sm text-white">{mvp.nameZh} ({mvp.name})</span>
            <p className="text-xs text-purple-300">{mvp.title} · {mvp.skillName}</p>
          </div>
        </div>

        {/* 戰績數據網格 (嚴格遵循設計手冊，數字使用 tabular-nums 與簡潔排版) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 my-5 text-left">
          <div className="bg-slate-950/60 border border-slate-800 p-3 rounded-xl">
            <span className="text-slate-400 text-xs flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-cyan-400" /> 通關時間
            </span>
            <span className="text-sm font-bold text-white mt-1 block tabular-nums">
              {formatTime(stats.elapsedSeconds)}
            </span>
          </div>

          <div className="bg-slate-950/60 border border-slate-800 p-3 rounded-xl">
            <span className="text-slate-400 text-xs flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-amber-400" /> 魔法書
            </span>
            <span className="text-sm font-bold text-amber-300 mt-1 block tabular-nums">
              {stats.tomesCollected} / {stats.totalTomes}
            </span>
          </div>

          <div className="bg-slate-950/60 border border-slate-800 p-3 rounded-xl">
            <span className="text-slate-400 text-xs flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-purple-400" /> 螢光微粒
            </span>
            <span className="text-sm font-bold text-purple-300 mt-1 block tabular-nums">
              {stats.glimsCollected} / {stats.totalGlims}
            </span>
          </div>

          <div className="bg-slate-950/60 border border-slate-800 p-3 rounded-xl">
            <span className="text-slate-400 text-xs">總跳躍次數</span>
            <span className="text-sm font-bold text-white mt-1 block tabular-nums">
              {stats.jumpsCount} 次
            </span>
          </div>

          <div className="bg-slate-950/60 border border-slate-800 p-3 rounded-xl">
            <span className="text-slate-400 text-xs">特技施展次數</span>
            <span className="text-sm font-bold text-white mt-1 block tabular-nums">
              {stats.skillsUsedCount} 次
            </span>
          </div>

          <div className="bg-slate-950/60 border border-slate-800 p-3 rounded-xl">
            <span className="text-slate-400 text-xs flex items-center gap-1">
              <Heart className="w-3 h-3 text-rose-400 fill-current" /> 夥伴擁抱
            </span>
            <span className="text-sm font-bold text-rose-300 mt-1 block tabular-nums">
              {stats.hugsCount} 次
            </span>
          </div>
        </div>

        {/* 重新挑戰按鈕 */}
        <button
          onClick={onRestart}
          className="w-full py-3 px-6 rounded-2xl bg-gradient-to-r from-amber-400 via-pink-500 to-purple-600 hover:from-amber-300 hover:to-purple-500 text-slate-950 font-extrabold text-base flex items-center justify-center gap-2 shadow-lg hover:shadow-[0_0_20px_rgba(236,72,153,0.5)] transition-all cursor-pointer"
        >
          <RotateCcw className="w-5 h-5 text-slate-950" />
          <span>再次探索莫諾斯島 (Play Again)</span>
        </button>
      </div>
    </div>
  );
};
