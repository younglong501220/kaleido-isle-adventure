import React from 'react';
import { X, Sparkles, BookOpen, Compass, Zap, Heart } from 'lucide-react';
import { CHARACTERS } from '../levelData';

interface GuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GuideModal: React.FC<GuideModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 select-none">
      <div className="bg-slate-900 border border-purple-800/80 rounded-2xl max-w-2xl w-full p-6 text-slate-200 shadow-2xl relative max-h-[90vh] overflow-y-auto">
        {/* 關閉按鈕 */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-2 rounded-lg bg-slate-800/60 hover:bg-slate-800 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* 標題 */}
        <div className="flex items-center gap-3 mb-5 border-b border-purple-900/60 pb-4">
          <span className="text-3xl">🏝️</span>
          <div>
            <h2 className="text-xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-pink-400 to-purple-300 font-['Fredoka',sans-serif]">
              莫諾斯島探險手冊 · 操作與角色秘笈
            </h2>
            <p className="text-xs text-purple-300/80">
              Disney Illusion Island 幻影島冒險指引
            </p>
          </div>
        </div>

        {/* 故事背景與目標 */}
        <div className="mb-6 space-y-2">
          <div className="flex items-center gap-2 text-amber-300 font-semibold text-sm">
            <BookOpen className="w-4 h-4" />
            <span>冒險目標：尋回三本失落的知識魔法書</span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            神祕的莫諾斯島（Monoth）正面臨前所未有的危機！三本守護島嶼平衡的古代典籍被竊取並隱匿在各個區域：
            帕沃尼亞花園的<b>《知識之書》</b>、吉茲莫城深處的<b>《工藝之書》</b>以及星象穹頂的<b>《星象之書》</b>。
            米奇與好友們必須齊心協力，善用各自的專屬動作解鎖全島，最終前往大聖殿解開封印！
          </p>
        </div>

        {/* 四大主角與專屬能力 */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-purple-200 flex items-center gap-2 mb-3">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span>四大英雄特技 (隨時自由切換)</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {Object.values(CHARACTERS).map(c => (
              <div
                key={c.id}
                className="bg-slate-950/60 border border-slate-800 rounded-xl p-3 flex gap-3 items-start"
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center text-xl shrink-0"
                  style={{ backgroundColor: `${c.color}25`, border: `1.5px solid ${c.color}` }}
                >
                  {c.avatarIcon}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-white">{c.nameZh}</span>
                    <span className="text-[10px] text-purple-300">{c.skillName}</span>
                  </div>
                  <p className="text-xs text-slate-300 mt-1 leading-snug">
                    {c.skillDesc}
                  </p>
                  <p className="text-[11px] text-amber-300 font-mono mt-1">
                    👉 {c.skillKeyHint}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 操作按鍵一覽 */}
        <div className="mb-6 bg-slate-950/70 border border-purple-900/40 rounded-xl p-4">
          <h3 className="text-sm font-semibold text-purple-200 flex items-center gap-2 mb-3">
            <Compass className="w-4 h-4 text-purple-400" />
            <span>操作指南 (鍵盤 / 觸控)</span>
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            <div className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
              <span className="text-slate-400 block text-[11px]">移動 / 轉向</span>
              <span className="font-bold text-white mt-1 block">A / D 或 ← / →</span>
            </div>
            <div className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
              <span className="text-slate-400 block text-[11px]">跳躍 / 踩牆</span>
              <span className="font-bold text-white mt-1 block">W / 空白鍵 / ↑</span>
            </div>
            <div className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
              <span className="text-slate-400 block text-[11px]">特殊技能</span>
              <span className="font-bold text-amber-300 mt-1 block">J / Shift / 技能鈕</span>
            </div>
            <div className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
              <span className="text-slate-400 block text-[11px]">切換角色</span>
              <span className="font-bold text-purple-300 mt-1 block">數字鍵 1 ~ 4</span>
            </div>
          </div>
          <div className="mt-3 flex items-center gap-2 text-xs text-pink-300">
            <Heart className="w-4 h-4 fill-current shrink-0" />
            <span>友情小撇步：按下 <b>[H]</b> 或點擊 <b>[擁抱]</b> 鍵可以給夥伴溫馨擁抱，綻放滿屏愛心特效！</span>
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-sm transition-colors cursor-pointer"
        >
          出發！開始探險莫諾斯島
        </button>
      </div>
    </div>
  );
};
