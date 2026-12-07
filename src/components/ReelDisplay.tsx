import React from 'react';
import type { SymbolId } from '../game/simulation';
import { SymbolSprite } from './GameAssets';

interface ReelDisplayProps {
  reels: [SymbolId, SymbolId, SymbolId];
  isSpinning: boolean;
  outcomeType: 'idle' | 'gain' | 'loss';
  spinKey: number;
}

export const ReelDisplay: React.FC<ReelDisplayProps> = ({
  reels,
  isSpinning,
  outcomeType,
  spinKey,
}) => {
  const frameAccent =
    outcomeType === 'gain'
      ? 'ring-2 ring-amber-300/90'
      : outcomeType === 'loss'
        ? 'ring-2 ring-red-400/75'
        : 'ring-1 ring-amber-200/40';

  return (
    <div
      className={`w-full rounded-2xl p-2 bg-gradient-to-b from-amber-400 via-yellow-500 to-amber-700 shadow-[0_6px_16px_rgba(4,12,34,0.55)] ${frameAccent}`}
      data-testid="reel-window"
    >
      <div className="grid grid-cols-3 gap-2 rounded-xl bg-amber-950/90 p-1.5">
        {reels.map((symbolId, index) => (
          <div
            key={`${spinKey}-${index}`}
            className={`reel-drum relative aspect-square rounded-lg border-2 flex items-center justify-center overflow-hidden p-2 ${
              outcomeType === 'gain' && !isSpinning
                ? 'border-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.65)]'
                : 'border-amber-500/70'
            }`}
          >
            {/* Subtle specular gloss bar across top of reel window */}
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-white/55 to-transparent"
              aria-hidden="true"
            />
            <div
              className={`w-full h-full flex items-center justify-center ${
                isSpinning ? 'animate-reel-spin' : ''
              }`}
              style={isSpinning ? { animationDelay: `${index * 70}ms` } : undefined}
            >
              <SymbolSprite id={symbolId} className="w-full h-full max-w-[74px] max-h-[74px]" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
