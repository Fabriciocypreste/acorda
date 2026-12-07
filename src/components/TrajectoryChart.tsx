import React from 'react';
import { INITIAL_BALANCE } from '../game/simulation';

interface TrajectoryChartProps {
  history: number[];
  netPercentage: number;
}

export const TrajectoryChart: React.FC<TrajectoryChartProps> = ({ history, netPercentage }) => {
  const width = 280;
  const height = 112;
  const padX = 20;
  const padTop = 20;
  const padBottom = 22;

  const minVal = Math.min(200, ...history);
  const maxVal = Math.max(1250, ...history);
  const span = maxVal - minVal || 1;

  const count = Math.max(2, history.length);
  const points = history.map((val, idx) => {
    const x =
      history.length === 1
        ? width / 2
        : padX + (idx / (count - 1)) * (width - padX * 2);
    const y =
      height - padBottom - ((val - minVal) / span) * (height - padTop - padBottom);
    return { x, y, val };
  });

  const polylineStr = points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const baselineY =
    height - padBottom - ((INITIAL_BALANCE - minVal) / span) * (height - padTop - padBottom);

  const areaPath =
    points.length > 1
      ? `M ${points[0].x.toFixed(1)} ${(height - padBottom).toFixed(1)} ` +
        points.map((p) => `L ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ') +
        ` L ${points[points.length - 1].x.toFixed(1)} ${(height - padBottom).toFixed(1)} Z`
      : '';

  const first = points[0];
  const last = points[points.length - 1];
  const isLoss = netPercentage < 0;
  const lineColor = isLoss ? '#f87171' : '#34d399';
  const badgeBg = isLoss
    ? 'bg-gradient-to-b from-red-500 to-red-700 border-red-200/80'
    : 'bg-gradient-to-b from-emerald-500 to-emerald-700 border-emerald-200/80';

  const pctLabel = netPercentage > 0 ? `+${netPercentage}%` : `${netPercentage}%`;

  return (
    <div className="relative rounded-xl bg-[#071a46]/90 border border-blue-400/30 p-2.5 overflow-hidden flex flex-col justify-between">
      <div className="flex items-center justify-between gap-2 mb-1">
        <span className="text-[11px] font-semibold text-blue-200/95">
          Evolução do saldo fictício
        </span>
        <span
          className={`font-display text-xs font-bold tabular-nums text-white px-2 py-0.5 rounded-md border shadow-sm ${badgeBg}`}
        >
          {pctLabel}
        </span>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-[104px] block"
        role="img"
        aria-label={`Gráfico da trajetória do saldo fictício com variação final de ${pctLabel}`}
      >
        <defs>
          <linearGradient id="lossAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={lineColor} stopOpacity="0.42" />
            <stop offset="100%" stopColor={lineColor} stopOpacity="0.04" />
          </linearGradient>
        </defs>

        {/* Subtle grid lines */}
        {[0.25, 0.5, 0.75].map((ratio) => (
          <line
            key={ratio}
            x1={padX}
            y1={padTop + ratio * (height - padTop - padBottom)}
            x2={width - padX}
            y2={padTop + ratio * (height - padTop - padBottom)}
            stroke="rgba(148, 163, 184, 0.16)"
            strokeWidth="1"
          />
        ))}

        {/* Initial R$ 1.000 reference dashed line */}
        <line
          x1={padX}
          y1={baselineY}
          x2={width - padX}
          y2={baselineY}
          stroke="rgba(253, 224, 71, 0.55)"
          strokeWidth="1.2"
          strokeDasharray="4 3"
        />

        {areaPath && <path d={areaPath} fill="url(#lossAreaGrad)" />}

        {points.length > 1 && (
          <polyline
            fill="none"
            stroke={lineColor}
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={polylineStr}
          />
        )}

        {points.map((pt, i) => (
          <circle
            key={i}
            cx={pt.x}
            cy={pt.y}
            r={i === points.length - 1 ? 5 : 3}
            fill={i === points.length - 1 ? '#fef08a' : lineColor}
            stroke="#061844"
            strokeWidth="1.5"
          />
        ))}

        {first && (
          <text
            x={first.x}
            y={Math.min(height - 5, first.y + 16)}
            textAnchor="start"
            fill="#cbd5e1"
            fontSize="10"
            fontWeight="700"
          >
            R$ {first.val}
          </text>
        )}

        {last && points.length > 1 && (
          <text
            x={last.x}
            y={height - 4}
            textAnchor="end"
            fill="#fef08a"
            fontSize="11"
            fontWeight="800"
          >
            Final: R$ {last.val}
          </text>
        )}
      </svg>
    </div>
  );
};
