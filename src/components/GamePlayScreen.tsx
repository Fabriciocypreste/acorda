import React from 'react';
import {
  ChevronRight,
  Flag,
  Info,
  TrendingDown,
  TrendingUp,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  TOTAL_STAGES,
  formatBRL,
  getActiveStage,
  getCurrentBalance,
  getNetDelta,
  getNetLoss,
  getNextStage,
  type SymbolId,
} from '../game/simulation';
import { GameLogo, MunicipalHeader, SymbolSprite, TigraoMascot } from './GameAssets';
import { ReelDisplay } from './ReelDisplay';
import { StageStepper } from './StageStepper';

interface GamePlayScreenProps {
  completedStages: number;
  isSpinning: boolean;
  spinKey: number;
  isMuted: boolean;
  onAdvance: () => void;
  onFinishEarly: () => void;
  onToggleMute: () => void;
  onOpenAbout: () => void;
}

const IDLE_REELS: [SymbolId, SymbolId, SymbolId] = ['sino', 'trevo', 'coroa'];

export const GamePlayScreen: React.FC<GamePlayScreenProps> = ({
  completedStages,
  isSpinning,
  spinKey,
  isMuted,
  onAdvance,
  onFinishEarly,
  onToggleMute,
  onOpenAbout,
}) => {
  const activeStage = getActiveStage(completedStages);
  const nextStage = getNextStage(completedStages);
  const currentBalance = getCurrentBalance(completedStages);
  const netDelta = getNetDelta(completedStages);
  const netLoss = getNetLoss(completedStages);

  const displayReels: [SymbolId, SymbolId, SymbolId] = activeStage
    ? activeStage.reels
    : IDLE_REELS;

  const outcomeType: 'idle' | 'gain' | 'loss' = activeStage ? activeStage.outcomeType : 'idle';
  const isFinishedAllStages = completedStages >= TOTAL_STAGES;

  const primaryButtonLabel = isSpinning
    ? 'EXECUTANDO ETAPA...'
    : completedStages === 0
      ? 'INICIAR ETAPA 1'
      : isFinishedAllStages
        ? 'VER RESULTADO FINAL'
        : `AVANÇAR PARA ETAPA ${completedStages + 1}`;

  return (
    <main className="relative z-10 flex flex-col justify-between min-h-full px-3.5 pb-3 pt-0 gap-2">
      {/* Compact Top Municipal Header */}
      <MunicipalHeader compact />

      {/* Top HUD Row: Mascot + Logo + Permanent Balance & Net Loss Counters */}
      <section className="grid grid-cols-[112px_1fr] gap-2.5 items-end mt-0.5">
        <div className="flex flex-col items-center">
          <GameLogo className="w-[114px] -mb-2 relative z-10" />
          <TigraoMascot
            className="w-[98px] -mb-2"
            mood={activeStage ? activeStage.outcomeType : 'idle'}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          {/* Dynamic Fictitious Balance */}
          <div
            className="gold-frame-thin rounded-xl bg-gradient-to-b from-[#1354b8] via-[#0b3886] to-[#061f52] px-2.5 py-1.5 flex items-center justify-between gap-2"
            aria-live="polite"
          >
            <div className="flex items-center gap-1.5 min-w-0">
              <SymbolSprite id="moedas" className="w-7 h-7 shrink-0" />
              <div className="min-w-0">
                <span className="block text-[10px] font-bold uppercase tracking-wide text-blue-100 leading-none">
                  Saldo fictício
                </span>
                <span
                  key={currentBalance}
                  data-testid="balance-value"
                  className="block font-display text-lg sm:text-xl font-bold text-amber-300 tabular-nums leading-tight text-stroke-dark animate-value-pop"
                >
                  {formatBRL(currentBalance)}
                </span>
              </div>
            </div>
          </div>

          {/* Permanent Net Loss Readout */}
          <div
            className={`gold-frame-thin rounded-xl px-2.5 py-1.5 flex items-center justify-between gap-2 ${
              netLoss > 0
                ? 'bg-gradient-to-b from-[#dc2626] via-[#b91c1c] to-[#7f1d1d]'
                : 'bg-gradient-to-b from-[#7f1d1d]/95 to-[#450a0a]/95'
            }`}
            aria-live="polite"
          >
            <div className="min-w-0">
              <span className="block text-[10px] font-bold uppercase tracking-wide text-red-100 leading-none">
                Prejuízo líquido
              </span>
              <span
                key={netLoss}
                data-testid="net-loss-value"
                className="block font-display text-base sm:text-lg font-bold text-white tabular-nums leading-tight text-stroke-dark"
              >
                {netLoss > 0 ? formatBRL(-netLoss) : 'R$ 0,00'}
              </span>
            </div>
            <div className="text-right shrink-0">
              {netDelta > 0 ? (
                <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-emerald-200 tabular-nums">
                  <TrendingUp className="w-3 h-3" aria-hidden="true" />
                  {formatBRL(netDelta, true)}
                </span>
              ) : netDelta < 0 ? (
                <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-amber-200 tabular-nums">
                  <TrendingDown className="w-3 h-3" aria-hidden="true" />
                  {Math.round((netDelta / 1000) * 100)}%
                </span>
              ) : (
                <span className="text-[10px] font-semibold text-red-100/90">Início</span>
              )}
            </div>
          </div>

          {/* Utility Mini Bar: 100% Fictitious Info + Mute */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onOpenAbout}
              className="flex-1 min-h-[34px] rounded-lg bg-[#991b1b]/90 hover:bg-[#b91c1c] border border-amber-300/75 px-2 py-1 flex items-center justify-center gap-1 text-[11px] font-bold text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            >
              <Info className="w-3.5 h-3.5 text-amber-300 shrink-0" aria-hidden="true" />
              <span className="truncate">Dinheiro 100% fictício</span>
            </button>

            <button
              type="button"
              onClick={onToggleMute}
              aria-label={isMuted ? 'Ativar som' : 'Silenciar som'}
              title={isMuted ? 'Ativar som' : 'Silenciar som'}
              className="min-w-[38px] min-h-[34px] rounded-lg bg-[#08255d]/90 hover:bg-[#0d388a] border border-amber-300/60 flex items-center justify-center text-amber-200 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            >
              {isMuted ? (
                <VolumeX className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Volume2 className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </section>

      {/* Main Golden Stage Cabinet */}
      <section className="gold-frame rounded-2xl bg-gradient-to-b from-[#0b388c]/96 via-[#161b5e]/96 to-[#240f3b]/96 p-3 flex flex-col gap-2.5">
        <StageStepper completedStages={completedStages} isSpinning={isSpinning} />

        {/* Stage Info Header */}
        <div className="rounded-xl bg-[#071842]/80 border border-blue-400/30 px-3 py-2 text-center">
          <div className="text-[11px] font-bold text-amber-300 tracking-wide">
            {activeStage
              ? `${activeStage.title} · Trajetória programada`
              : 'Trajetória programada · Demonstração educativa'}
          </div>
          <p className="mt-0.5 text-xs sm:text-[13px] font-semibold text-white leading-snug">
            {activeStage
              ? activeStage.scenarioLine
              : nextStage
                ? `Você começa com R$ 1.000,00 fictícios. Próxima etapa: aposta simulada de ${formatBRL(nextStage.wager)}.`
                : ''}
          </p>

          {/* Compact Round Delta Readout */}
          {activeStage && !isSpinning && (
            <div className="mt-1.5 flex items-center justify-center flex-wrap gap-x-3 gap-y-0.5 text-xs font-bold tabular-nums">
              <span className="text-blue-200 whitespace-nowrap">
                Aposta: <strong className="text-white">{formatBRL(activeStage.wager)}</strong>
              </span>
              <span aria-hidden="true" className="text-blue-400/70">
                ·
              </span>
              <span
                className={`whitespace-nowrap ${
                  activeStage.netChange >= 0 ? 'text-emerald-300' : 'text-red-300'
                }`}
              >
                Etapa: <strong>{formatBRL(activeStage.netChange, true)}</strong>
              </span>
            </div>
          )}
        </div>

        {/* 3-Reel Golden Symbol Display */}
        <ReelDisplay
          reels={displayReels}
          isSpinning={isSpinning}
          outcomeType={outcomeType}
          spinKey={spinKey}
        />

        {/* Calm 1-line Factual Note (No nagging or scolding) */}
        <div className="rounded-xl bg-[#fff8e8] border-2 border-amber-400 px-3 py-2 text-center shadow-inner">
          <p className="text-xs sm:text-[13px] font-bold text-[#102454] leading-snug">
            {activeStage
              ? activeStage.factualNote
              : 'Observe como ganhos iniciais temporários podem mascarar perdas acumuladas.'}
          </p>
        </div>
      </section>

      {/* Bottom Thumb-Zone Actions */}
      <section className="flex flex-col gap-2 mt-auto">
        <button
          type="button"
          onClick={onAdvance}
          disabled={isSpinning}
          data-testid="advance-stage-btn"
          className="btn-3d-green w-full min-h-[54px] rounded-full px-5 py-2.5 flex items-center justify-center gap-2 font-display text-lg sm:text-xl font-bold tracking-wide text-white text-stroke-dark cursor-pointer disabled:opacity-75 disabled:cursor-wait focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300"
        >
          <span>{primaryButtonLabel}</span>
          {!isSpinning && <ChevronRight className="w-6 h-6 stroke-[3]" aria-hidden="true" />}
        </button>

        <button
          type="button"
          onClick={onFinishEarly}
          disabled={isSpinning}
          data-testid="finish-early-btn"
          className="w-full min-h-[44px] rounded-xl bg-[#072052]/92 hover:bg-[#0d337c] border border-amber-300/65 px-4 py-2 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-amber-200 transition-colors cursor-pointer disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
        >
          <Flag className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Encerrar e ver resultado agora</span>
        </button>
      </section>
    </main>
  );
};
