import React from 'react';
import { SYMBOL_SPRITES, type SymbolId } from '../game/simulation';

export const ASSET_PATHS = {
  backdrop: '/assets/aistudio/fundo_0a0d9da3.png',
  header: '/assets/aistudio/cabecalho_1d9f09b4.png',
  logo: '/assets/aistudio/logo_4cf94659.png',
  mascot: '/assets/aistudio/mascote_d8e40cea.png',
  playButton: '/assets/aistudio/botao_referencia_6cb019c3.png',
  symbols: '/assets/aistudio/simbolos_391e076a.png',
} as const;

interface MunicipalHeaderProps {
  compact?: boolean;
}

export const MunicipalHeader: React.FC<MunicipalHeaderProps> = ({ compact = false }) => {
  return (
    <div className="flex flex-col items-center w-full select-none shrink-0">
      <div
        className={`w-full flex justify-center drop-shadow-[0_6px_12px_rgba(4,18,48,0.45)] ${
          compact ? 'max-w-[205px]' : 'max-w-[248px]'
        }`}
      >
        <svg
          viewBox="112 90 1948 544"
          className="w-full h-auto block"
          role="img"
          aria-label="Prefeitura de Vila Velha — proposta institucional em avaliação"
        >
          <image
            href={ASSET_PATHS.header}
            x="0"
            y="0"
            width="2172"
            height="724"
            preserveAspectRatio="xMidYMid meet"
          />
        </svg>
      </div>
      <p className="mt-0.5 text-[10px] sm:text-[11px] font-semibold tracking-tight text-white/95 bg-[#062152]/75 px-2.5 py-0.5 rounded-b-lg border-x border-b border-amber-300/40 text-center leading-tight">
        Proposta institucional em avaliação · marca ainda não aprovada
      </p>
    </div>
  );
};

interface GameLogoProps {
  className?: string;
}

export const GameLogo: React.FC<GameLogoProps> = ({ className = 'w-full max-w-[260px]' }) => {
  return (
    <div className={`${className} select-none drop-shadow-[0_8px_16px_rgba(6,24,66,0.55)]`}>
      <svg
        viewBox="490 0 1196 716"
        className="w-full h-auto block"
        role="img"
        aria-label="Acorda, Tigrão! Perca a ilusão. Não perca seu dinheiro."
      >
        <image
          href={ASSET_PATHS.logo}
          x="0"
          y="0"
          width="2172"
          height="724"
          preserveAspectRatio="xMidYMid meet"
        />
      </svg>
    </div>
  );
};

interface TigraoMascotProps {
  className?: string;
  mood?: 'idle' | 'gain' | 'loss' | 'summary';
}

export const TigraoMascot: React.FC<TigraoMascotProps> = ({
  className = 'w-36',
  mood = 'idle',
}) => {
  const moodTransform =
    mood === 'gain'
      ? 'scale-[1.03] -translate-y-1'
      : mood === 'loss'
        ? 'scale-[0.98] -rotate-2'
        : mood === 'summary'
          ? 'scale-100'
          : 'animate-mascot-float';

  return (
    <div
      className={`${className} select-none transition-transform duration-300 ease-out drop-shadow-[0_10px_18px_rgba(6,22,60,0.55)] ${moodTransform}`}
    >
      <svg
        viewBox="8 8 1048 1408"
        className="w-full h-auto block"
        role="img"
        aria-label="Mascote Tigrão segurando celular"
      >
        <image
          href={ASSET_PATHS.mascot}
          x="0"
          y="0"
          width="1086"
          height="1448"
          preserveAspectRatio="xMidYMid meet"
        />
      </svg>
    </div>
  );
};

interface PlayNowButtonAssetProps {
  onClick: () => void;
}

export const PlayNowButtonAsset: React.FC<PlayNowButtonAssetProps> = ({ onClick }) => {
  return (
    <button
      type="button"
      data-start="true"
      onClick={onClick}
      aria-label="Jogar agora — Começar demonstração educativa"
      className="group relative w-full max-w-[290px] min-h-[64px] cursor-pointer select-none rounded-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300 transition-transform duration-150 ease-out hover:scale-[1.025] active:scale-[0.97] drop-shadow-[0_10px_20px_rgba(4,18,48,0.55)]"
    >
      <svg
        viewBox="140 76 1880 594"
        className="w-full h-auto block pointer-events-none"
        aria-hidden="true"
      >
        <image
          href={ASSET_PATHS.playButton}
          x="0"
          y="0"
          width="2172"
          height="724"
          preserveAspectRatio="xMidYMid meet"
        />
      </svg>
    </button>
  );
};

interface SymbolSpriteProps {
  id: SymbolId;
  className?: string;
}

export const SymbolSprite: React.FC<SymbolSpriteProps> = ({ id, className = 'w-16 h-16' }) => {
  const def = SYMBOL_SPRITES[id];
  return (
    <svg
      viewBox={`${def.x} ${def.y} ${def.w} ${def.h}`}
      className={`${className} block select-none drop-shadow-[0_4px_6px_rgba(15,23,42,0.3)]`}
      role="img"
      aria-label={def.label}
    >
      <image
        href={ASSET_PATHS.symbols}
        x="0"
        y="0"
        width="1254"
        height="1254"
        preserveAspectRatio="xMidYMid meet"
      />
    </svg>
  );
};
