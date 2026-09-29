import React from 'react';
import { Volume2, VolumeX, Music, HelpCircle, RotateCcw, Heart } from 'lucide-react';
import { CharacterId, Tome } from '../types';
import { CHARACTERS } from '../levelData';

interface HUDProps {
  activeCharId: CharacterId;
  hearts: number;
  maxHearts: number;
  tomes: Tome[];
  glimsCount: number;
  totalGlims: number;
  elapsedSeconds: number;
  isMuted: boolean;
  isMusicPlaying: boolean;
  onToggleMute: () => void;
  onToggleMusic: () => void;
  onOpenGuide: () => void;
  onRestart: () => void;
  onHugFriend: () => void;
}

export const HUD: React.FC<HUDProps> = ({
  activeCharId,
  hearts,
  maxHearts,
  tomes,
  glimsCount,
  totalGlims,
  elapsedSeconds,
  isMuted,
  isMusicPlaying,
  onToggleMute,
  onToggleMusic,
  onOpenGuide,
  onRestart,
  onHugFriend
}) => {
  const activeChar = CHARACTERS[activeCharId];
  const tomesCollectedCount = tomes.filter(t => t.collected).length;

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <header className="w-full bg-slate-950/80 backdrop-blur-md border-b border-purple-900/60 px-4 py-2.5 flex items-center justify-between text-slate-100 z-30 select-none shadow-md">
      {/* Zone 1: Brand Wordmark & Active Hero Badge */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <span className="text-2xl drop-shadow-[0_2px_8px_rgba(239,68,68,0.5)]">✨</span>
          <div>
            <h1 className="font-extrabold text-base md:text-lg tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-pink-400 to-purple-300 font-['Fredoka',sans-serif]">
              迪士尼 幻影島
            </h1>
            <p className="text-[11px] text-purple-300/80 hidden sm:block">
              莫諾斯島冒險 · Illusion Island
            </p>
          </div>
        </div>

        {/* 角色生命愛心 */}
        <div className="hidden lg:flex items-center gap-1.5 ml-3 pl-3 border-l border-purple-800/60">
          {Array.from({ length: maxHearts }).map((_, idx) => (
            <Heart
              key={idx}
              className={`w-5 h-5 transition-transform duration-200 ${
                idx < hearts
                  ? 'fill-rose-500 text-rose-400 animate-pulse scale-105'
                  : 'text-slate-600 fill-slate-800'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Zone 2: 魔法書進度 & 螢光微粒統計 (嚴格遵循無膠囊零藥丸排版) */}
      <div className="flex items-center gap-4 text-xs md:text-sm">
        {/* 三本失落魔法書 */}
        <div className="flex items-center gap-2">
          <span className="text-slate-400 hidden md:inline">魔法書:</span>
          <div className="flex items-center gap-1.5">
            {tomes.map((t, idx) => (
              <div
                key={t.id}
                title={`${t.titleZh} (${t.collected ? '已收集' : '未尋獲'})`}
                className={`w-7 h-8 rounded border flex items-center justify-center text-xs transition-all ${
                  t.collected
                    ? 'bg-purple-900/80 border-amber-300 shadow-[0_0_10px_rgba(250,204,21,0.6)] scale-105'
                    : 'bg-slate-900/60 border-slate-700/60 text-slate-500 opacity-60'
                }`}
              >
                {t.collected ? t.rune : `${idx + 1}`}
              </div>
            ))}
          </div>
          <span className="text-amber-300 font-bold tabular-nums">
            {tomesCollectedCount}/3
          </span>
        </div>

        <span className="text-purple-600 hidden sm:inline" aria-hidden="true">·</span>

        {/* 螢光微粒 Glims */}
        <div className="flex items-center gap-1.5 text-cyan-300">
          <span className="text-sm">💎</span>
          <span className="tabular-nums font-semibold">
            {glimsCount}
            <span className="text-cyan-500/70 text-[11px] hidden sm:inline">/{totalGlims}</span>
          </span>
        </div>

        <span className="text-purple-600 hidden sm:inline" aria-hidden="true">·</span>

        {/* 冒險計時 */}
        <div className="text-purple-200/80 font-mono text-xs tabular-nums hidden sm:block">
          {formatTime(elapsedSeconds)}
        </div>
      </div>

      {/* Zone 3: 功能按鈕群 (音效、音樂、指引、重來、好友擁抱) */}
      <div className="flex items-center gap-1.5 md:gap-2">
        {/* 好友溫馨擁抱 */}
        <button
          onClick={onHugFriend}
          title="給夥伴一個溫暖擁抱 (回覆生命/元氣加油)"
          className="px-2.5 py-1.5 rounded-lg bg-pink-600/30 hover:bg-pink-600/50 border border-pink-500/50 text-pink-200 text-xs font-medium flex items-center gap-1 transition-colors cursor-pointer"
        >
          <span>🫂</span>
          <span className="hidden xl:inline">擁抱夥伴</span>
        </button>

        {/* 背景音樂 */}
        <button
          onClick={onToggleMusic}
          title={isMusicPlaying ? '關閉背景音樂' : '開啟背景音樂'}
          className={`p-2 rounded-lg border transition-colors cursor-pointer ${
            isMusicPlaying
              ? 'bg-purple-600/30 border-purple-500 text-purple-200'
              : 'bg-slate-900/60 border-slate-700 text-slate-400 hover:text-slate-200'
          }`}
        >
          <Music className="w-4 h-4" />
        </button>

        {/* 音效切換 */}
        <button
          onClick={onToggleMute}
          title={isMuted ? '解除靜音' : '音效靜音'}
          className="p-2 rounded-lg border border-slate-700 bg-slate-900/60 text-slate-300 hover:text-white transition-colors cursor-pointer"
        >
          {isMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4" />}
        </button>

        {/* 遊戲說明 */}
        <button
          onClick={onOpenGuide}
          title="遊戲操作與角色技能"
          className="p-2 rounded-lg border border-slate-700 bg-slate-900/60 text-slate-300 hover:text-white transition-colors cursor-pointer"
        >
          <HelpCircle className="w-4 h-4" />
        </button>

        {/* 重置 */}
        <button
          onClick={onRestart}
          title="重新開始冒險"
          className="p-2 rounded-lg border border-slate-700 bg-slate-900/60 text-slate-300 hover:text-rose-400 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};
