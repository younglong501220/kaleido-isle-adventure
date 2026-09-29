import React from 'react';
import { CharacterId } from '../types';
import { CHARACTERS } from '../levelData';

interface CharacterBarProps {
  activeCharId: CharacterId;
  onSelectCharacter: (id: CharacterId) => void;
}

export const CharacterBar: React.FC<CharacterBarProps> = ({
  activeCharId,
  onSelectCharacter
}) => {
  const charList = Object.values(CHARACTERS);

  return (
    <div className="w-full max-w-4xl mx-auto px-3 py-2 flex items-center justify-between gap-2 overflow-x-auto select-none">
      <div className="flex items-center gap-2 w-full justify-center">
        {charList.map((c, index) => {
          const isActive = c.id === activeCharId;
          const shortcutKey = index + 1;

          return (
            <button
              key={c.id}
              onClick={() => onSelectCharacter(c.id)}
              className={`flex items-center gap-2.5 px-3 py-2 rounded-xl transition-all border text-left cursor-pointer ${
                isActive
                  ? 'bg-purple-900/60 border-purple-400 text-white shadow-[0_0_15px_rgba(168,85,247,0.35)] scale-[1.02]'
                  : 'bg-slate-900/50 border-slate-800 text-slate-300 hover:bg-slate-800/60 hover:text-white'
              }`}
            >
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-lg font-bold shrink-0 shadow-inner"
                style={{ backgroundColor: `${c.color}25`, border: `1.5px solid ${c.color}` }}
              >
                <span>{c.avatarIcon}</span>
              </div>

              <div className="min-w-0 pr-1">
                <div className="flex items-center gap-1.5 leading-none">
                  <span className="font-bold text-xs md:text-sm text-slate-100 whitespace-nowrap">
                    {c.nameZh}
                  </span>
                  <span className="text-[10px] px-1 py-0.5 rounded bg-slate-800 text-slate-400 font-mono hidden sm:inline">
                    [{shortcutKey}]
                  </span>
                </div>
                <p className="text-[11px] text-purple-300/80 truncate max-w-[120px] md:max-w-[170px] mt-0.5">
                  {c.skillName.split(' ')[0]}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
