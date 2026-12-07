import React from 'react';
import { Check } from 'lucide-react';
import { TOTAL_STAGES } from '../game/simulation';

interface StageStepperProps {
  completedStages: number;
  isSpinning: boolean;
}

export const StageStepper: React.FC<StageStepperProps> = ({ completedStages, isSpinning }) => {
  const activeStep = isSpinning
    ? Math.min(TOTAL_STAGES, completedStages + 1)
    : Math.min(TOTAL_STAGES, Math.max(1, completedStages === 0 ? 1 : completedStages));

  const labelText =
    completedStages === 0 && !isSpinning
      ? `PRONTO PARA ETAPA 1 DE ${TOTAL_STAGES}`
      : `ETAPA ${activeStep} DE ${TOTAL_STAGES}`;

  return (
    <div className="w-full" aria-label={`Progresso: ${completedStages} de ${TOTAL_STAGES} etapas concluídas`}>
      <div className="flex items-center justify-center mb-1.5">
        <span className="font-display text-sm sm:text-base font-bold tracking-wide text-amber-200 text-stroke-dark uppercase">
          {labelText}
        </span>
      </div>

      <div className="relative flex items-center justify-between px-1">
        {/* Track Container */}
        <div
          className="absolute left-5 right-5 top-1/2 -translate-y-1/2 h-1.5 rounded-full bg-slate-900/75 border border-blue-400/30 overflow-hidden"
          aria-hidden="true"
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-amber-300 transition-all duration-300"
            style={{
              width: `${
                (Math.max(0, Math.min(TOTAL_STAGES - 1, completedStages - 1)) /
                  (TOTAL_STAGES - 1)) *
                100
              }%`,
            }}
          />
        </div>

        {Array.from({ length: TOTAL_STAGES }, (_, idx) => {
          const stepNum = idx + 1;
          const isCompleted = stepNum <= completedStages;
          const isCurrent =
            (isSpinning && stepNum === completedStages + 1) ||
            (!isSpinning && completedStages === 0 && stepNum === 1) ||
            (!isSpinning && completedStages > 0 && stepNum === completedStages);

          return (
            <div
              key={stepNum}
              className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center font-display text-sm font-bold tabular-nums transition-transform duration-200 ${
                isCurrent
                  ? 'bg-gradient-to-b from-amber-300 via-amber-400 to-orange-500 text-blue-950 border-2 border-yellow-100 shadow-[0_0_14px_rgba(251,191,36,0.9)] scale-110'
                  : isCompleted
                    ? 'bg-gradient-to-b from-emerald-400 to-emerald-600 text-white border-2 border-emerald-200 shadow-md'
                    : 'bg-gradient-to-b from-slate-200 to-slate-400 text-blue-950 border-2 border-white/80 opacity-90'
              }`}
              aria-current={isCurrent ? 'step' : undefined}
            >
              {isCompleted && !isCurrent ? (
                <Check className="w-4 h-4 stroke-[3]" aria-hidden="true" />
              ) : (
                stepNum
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
