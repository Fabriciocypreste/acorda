import React from 'react';
import { GraduationCap, HeartHandshake, Info } from 'lucide-react';
import { INITIAL_BALANCE, TOTAL_STAGES, formatBRL } from '../game/simulation';
import {
  GameLogo,
  MunicipalHeader,
  PlayNowButtonAsset,
  SymbolSprite,
  TigraoMascot,
} from './GameAssets';

interface TitleScreenProps {
  onStart: () => void;
  onOpenSupport: () => void;
  onOpenAbout: () => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  onStart,
  onOpenSupport,
  onOpenAbout,
}) => {
  return (
    <main className="relative z-10 flex flex-col justify-between min-h-full px-4 pb-3 pt-0">
      {/* Top Municipal Proposal Header */}
      <MunicipalHeader />

      {/* Center Hero: Logo + Mascot */}
      <section className="flex flex-col items-center mt-1">
        <GameLogo className="w-full max-w-[268px] sm:max-w-[280px]" />

        <div className="-mt-3 -mb-4 relative z-10 flex justify-center">
          <TigraoMascot className="w-[152px] sm:w-[168px]" mood="idle" />
        </div>
      </section>

      {/* Bottom Interactive Dock */}
      <section className="relative z-20 flex flex-col items-center gap-2.5 mt-1">
        {/* Initial Fictitious Balance Display */}
        <div className="w-full gold-frame rounded-2xl bg-gradient-to-b from-[#1354b8] via-[#0c3a8a] to-[#08245c] px-4 py-2.5 flex items-center justify-center gap-3">
          <SymbolSprite id="moedas" className="w-11 h-11 shrink-0" />
          <div className="flex flex-col">
            <span className="text-[11px] font-bold uppercase tracking-wide text-blue-100 leading-tight">
              Saldo inicial fictício
            </span>
            <span className="font-display text-2xl sm:text-[26px] font-bold text-amber-300 tabular-nums leading-tight text-stroke-dark">
              {formatBRL(INITIAL_BALANCE)}
            </span>
          </div>
        </div>

        {/* Primary CTA using provided 3D button asset */}
        <div className="w-full flex justify-center">
          <PlayNowButtonAsset onClick={onStart} />
        </div>

        {/* Educational Clarity Panel */}
        <div className="w-full gold-frame-thin rounded-2xl bg-[#fff8eb]/95 px-3.5 py-2.5 flex items-center gap-3 text-[#0c265c]">
          <div className="w-9 h-9 rounded-xl bg-blue-100 flex items-center justify-center shrink-0 border border-blue-200">
            <GraduationCap className="w-5 h-5 text-blue-800" aria-hidden="true" />
          </div>
          <p className="text-xs sm:text-[13px] font-bold leading-snug">
            Demonstração educativa em {TOTAL_STAGES} etapas finitas.{' '}
            <span className="text-red-700">Dinheiro 100% fictício</span> — sem depósitos, saques ou
            Pix.
          </p>
        </div>

        {/* Utility Actions Footer Strip */}
        <div className="w-full grid grid-cols-2 gap-2 pt-0.5">
          <button
            type="button"
            onClick={onOpenSupport}
            className="min-h-[44px] rounded-xl bg-[#072257]/90 hover:bg-[#0b3178] border border-amber-300/60 px-3 py-2 flex items-center justify-center gap-1.5 text-xs font-bold text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            <HeartHandshake className="w-4 h-4 text-emerald-300 shrink-0" aria-hidden="true" />
            <span className="whitespace-nowrap">Onde buscar ajuda</span>
          </button>

          <button
            type="button"
            onClick={onOpenAbout}
            className="min-h-[44px] rounded-xl bg-[#072257]/90 hover:bg-[#0b3178] border border-blue-300/45 px-3 py-2 flex items-center justify-center gap-1.5 text-xs font-bold text-blue-100 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            <Info className="w-4 h-4 text-amber-300 shrink-0" aria-hidden="true" />
            <span className="whitespace-nowrap">Regras e aviso</span>
          </button>
        </div>

        <p className="text-[11px] font-medium text-white/90 text-center leading-snug text-balance px-2">
          Projeto social de conscientização · Não substitui tratamento profissional
        </p>
      </section>
    </main>
  );
};
