import React from 'react';
import {
  ArrowDownCircle,
  BookOpen,
  HeartHandshake,
  Home,
  Pill,
  RotateCcw,
  ShieldCheck,
  ShoppingCart,
  Zap,
} from 'lucide-react';
import {
  INITIAL_BALANCE,
  TOTAL_STAGES,
  formatBRL,
  getBalanceHistory,
  getCurrentBalance,
  getFamilyExpensesImpact,
  getNetDelta,
  getNetLoss,
  getNetPercentage,
  type ExpenseIconKey,
} from '../game/simulation';
import { GameLogo, MunicipalHeader, SymbolSprite, TigraoMascot } from './GameAssets';
import { TrajectoryChart } from './TrajectoryChart';

interface SummaryScreenProps {
  completedStages: number;
  endedEarly: boolean;
  onRestart: () => void;
  onBackToTitle: () => void;
  onOpenSupport: () => void;
}

const EXPENSE_ICON_MAP: Record<ExpenseIconKey, React.FC<{ className?: string }>> = {
  market: ShoppingCart,
  energy: Zap,
  school: BookOpen,
  rent: Home,
  medicine: Pill,
};

export const SummaryScreen: React.FC<SummaryScreenProps> = ({
  completedStages,
  endedEarly,
  onRestart,
  onBackToTitle,
  onOpenSupport,
}) => {
  const finalBalance = getCurrentBalance(completedStages);
  const netDelta = getNetDelta(completedStages);
  const netLoss = getNetLoss(completedStages);
  const netPercentage = getNetPercentage(completedStages);
  const history = getBalanceHistory(completedStages);
  const expenses = getFamilyExpensesImpact(netLoss);

  return (
    <main className="relative z-10 flex flex-col gap-3 px-3.5 pb-5 pt-0">
      <MunicipalHeader compact />

      {/* Top Impact Banner */}
      <section className="flex items-center justify-center gap-2 pt-0.5">
        <TigraoMascot className="w-[82px] shrink-0" mood="summary" />
        <div className="flex flex-col items-center">
          <GameLogo className="w-[186px]" />
          <div className="-mt-1 rounded-full bg-gradient-to-b from-red-600 to-red-800 border border-amber-300 px-3 py-0.5 shadow-md">
            <span className="font-display text-xs sm:text-[13px] font-bold text-amber-200">
              A verdadeira vitória é saber parar
            </span>
          </div>
        </div>
      </section>

      {/* Simulation Result + Trajectory Card */}
      <section className="gold-frame rounded-2xl bg-gradient-to-b from-[#0b3380]/96 to-[#071c4a]/96 p-3 flex flex-col gap-2.5">
        <div className="flex items-center justify-between border-b border-blue-400/25 pb-1.5">
          <h1 className="font-display text-base sm:text-lg font-bold text-amber-300">
            Resultado da simulação
          </h1>
          <span className="text-[11px] font-bold text-blue-100 tabular-nums">
            {endedEarly
              ? `Encerrada na etapa ${completedStages} de ${TOTAL_STAGES}`
              : `${TOTAL_STAGES} de ${TOTAL_STAGES} etapas`}
          </span>
        </div>

        <div className="flex flex-col gap-2.5">
          {/* Numerical Readouts */}
          <div className="flex flex-col justify-between gap-2">
            <div className="flex items-center justify-between rounded-xl bg-[#071a46]/85 border border-blue-400/25 px-3 py-1.5">
              <div className="flex items-center gap-2">
                <SymbolSprite id="moedas" className="w-6 h-6 shrink-0" />
                <span className="text-xs font-semibold text-blue-100">Saldo inicial</span>
              </div>
              <span className="font-display text-sm sm:text-base font-bold text-white tabular-nums">
                {formatBRL(INITIAL_BALANCE)}
              </span>
            </div>

            <div className="flex items-center justify-between rounded-xl bg-[#071a46]/85 border border-blue-400/25 px-3 py-1.5">
              <span className="text-xs font-semibold text-blue-100">Saldo final (fictício)</span>
              <span
                data-testid="summary-final-balance"
                className="font-display text-sm sm:text-base font-bold text-amber-300 tabular-nums"
              >
                {formatBRL(finalBalance)}
              </span>
            </div>

            <div
              className={`rounded-xl px-3 py-2 border flex items-center justify-between ${
                netLoss > 0
                  ? 'bg-gradient-to-r from-red-700 to-red-800 border-amber-300/80'
                  : 'bg-gradient-to-r from-emerald-700 to-emerald-800 border-emerald-300/80'
              }`}
            >
              <div className="flex items-center gap-1.5">
                <ArrowDownCircle className="w-4 h-4 text-amber-200 shrink-0" aria-hidden="true" />
                <span className="text-xs font-bold text-white">
                  {netLoss > 0 ? 'Prejuízo fictício' : 'Decisão de parar'}
                </span>
              </div>
              <span
                data-testid="summary-net-loss"
                className="font-display text-base sm:text-lg font-bold text-amber-200 tabular-nums text-stroke-dark"
              >
                {netLoss > 0 ? formatBRL(-netLoss) : formatBRL(netDelta, true)}
              </span>
            </div>
          </div>

          {/* Trajectory Graph */}
          <TrajectoryChart history={history} netPercentage={netPercentage} />
        </div>

        {/* Explicit No Real Money Lost Reassurance */}
        <div className="rounded-xl bg-emerald-950/75 border border-emerald-400/50 px-3 py-2 flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-300 shrink-0" aria-hidden="true" />
          <p className="text-xs font-bold text-emerald-100 leading-snug">
            Nenhum dinheiro real foi perdido. Esta simulação usou saldo 100% fictício.
            {endedEarly && netLoss === 0
              ? ' Você optou por parar cedo — evitar continuar é a forma mais segura de proteger seu orçamento.'
              : ''}
          </p>
        </div>
      </section>

      {/* Household Expenses Impact Section (All 5 Mandatory Expenses) */}
      <section className="gold-frame rounded-2xl bg-gradient-to-b from-[#0b3380]/96 to-[#071c4a]/96 p-3 flex flex-col gap-2">
        <div className="text-center">
          <h2 className="font-display text-base font-bold text-amber-300">
            Impacto nas despesas da família
          </h2>
          <p className="text-xs font-medium text-blue-100 mt-0.5 leading-snug">
            {expenses.isProjectedReference
              ? `Se a trajetória programada chegasse ao fim (${formatBRL(-expenses.referenceAmount)}), esse valor poderia fazer falta em:`
              : `Com um prejuízo de ${formatBRL(expenses.referenceAmount)}, esse valor poderia cobrir ou ajudar em:`}
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-1.5" aria-label="Despesas familiares impactadas">
          {expenses.items.map((item) => {
            const Icon = EXPENSE_ICON_MAP[item.id];
            return (
              <li
                key={item.id}
                className="rounded-xl bg-[#071a46]/90 border border-blue-300/30 px-3 py-2 flex items-center gap-3"
              >
                <div className="w-8 h-8 rounded-lg bg-gradient-to-b from-amber-300 to-amber-500 flex items-center justify-center shrink-0 text-blue-950 shadow-sm">
                  <Icon className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-xs sm:text-[13px] font-extrabold text-white leading-tight">
                    {item.label}
                  </div>
                  <div className="text-[11px] font-medium text-blue-200 leading-tight mt-0.5">
                    {item.impactDetail}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Mandatory Closing Message Card */}
      <section className="gold-frame rounded-2xl bg-gradient-to-b from-[#fffaf0] to-[#ffefc9] p-4 text-center text-[#0b2357] flex flex-col gap-1.5">
        <h2 className="font-display text-xl sm:text-2xl font-bold text-red-700 tracking-tight">
          ACORDA, TIGRÃO!
        </h2>
        <p className="text-sm font-bold text-[#102a63] leading-snug text-balance">
          Se fosse dinheiro de verdade, esse valor poderia fazer falta na sua casa.
        </p>
        <p className="font-display text-lg sm:text-xl font-bold text-[#0a368a] mt-1 tracking-tight">
          SEJA TIGRÃO, NÃO TIGRINHO!
        </p>
        <p className="text-sm font-extrabold text-red-700">
          A verdadeira vitória é saber parar.
        </p>
      </section>

      {/* Primary Professional Support CTA + Calm Restart */}
      <section className="flex flex-col gap-2">
        <button
          type="button"
          onClick={onOpenSupport}
          data-testid="open-support-btn"
          className="btn-3d-green w-full min-h-[52px] rounded-full px-5 py-2.5 flex items-center justify-center gap-2 font-display text-base sm:text-lg font-bold text-white text-stroke-dark cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300"
        >
          <HeartHandshake className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span>Onde buscar orientação profissional</span>
        </button>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={onRestart}
            data-testid="restart-demo-btn"
            className="btn-3d-blue min-h-[46px] rounded-full px-3 py-2 flex items-center justify-center gap-1.5 font-display text-sm font-bold text-white text-stroke-dark cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Reiniciar demo</span>
          </button>

          <button
            type="button"
            onClick={onBackToTitle}
            className="min-h-[46px] rounded-full bg-[#072052]/90 hover:bg-[#0d337c] border-2 border-amber-300/65 px-3 py-2 flex items-center justify-center font-display text-sm font-bold text-amber-200 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            Tela inicial
          </button>
        </div>
      </section>

      {/* Institutional Evaluation Notice */}
      <footer className="text-center text-[11px] font-medium text-white/90 bg-[#061c48]/80 rounded-xl px-3 py-2 border border-blue-400/25 leading-snug">
        Protótipo educativo apresentado à Prefeitura de Vila Velha para avaliação institucional e
        profissional. Não constitui tratamento comprovado e não substitui acompanhamento clínico.
      </footer>
    </main>
  );
};
