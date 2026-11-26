import { useState } from 'react';
import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  Tooltip,
  type ChartOptions,
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';
import { formatCompactINR, formatINR } from '../utils/formatters';

ChartJS.register(
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
);

export interface DoughnutDatasetProps {
  labels: [string, string];
  values: [number, number];
}

export interface YearlyBarDatasetProps {
  labels: string[];
  primaryLabel: string;
  primaryValues: number[];
  secondaryLabel: string;
  secondaryValues: number[];
}

interface FinanceChartProps {
  title: string;
  doughnut: DoughnutDatasetProps;
  yearlyBar?: YearlyBarDatasetProps;
  defaultView?: 'doughnut' | 'bar';
}

export function FinanceChart({
  title,
  doughnut,
  yearlyBar,
  defaultView = 'doughnut',
}: FinanceChartProps) {
  const [view, setView] = useState<'doughnut' | 'bar'>(defaultView);

  const total = doughnut.values[0] + doughnut.values[1];
  const primaryPct = total > 0 ? Math.round((doughnut.values[0] / total) * 100) : 0;
  const secondaryPct = total > 0 ? 100 - primaryPct : 0;

  const doughnutData = {
    labels: doughnut.labels,
    datasets: [
      {
        data: doughnut.values,
        backgroundColor: ['#1E293B', '#059669'],
        borderColor: '#FFFFFF',
        borderWidth: 2,
        hoverOffset: 4,
      },
    ],
  };

  const doughnutOptions: ChartOptions<'doughnut'> = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '68%',
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: '#0F172A',
        padding: 10,
        cornerRadius: 6,
        callbacks: {
          label: (ctx) => {
            const val = Number(ctx.raw ?? 0);
            const pct = total > 0 ? ((val / total) * 100).toFixed(1) : '0';
            return ` ${ctx.label}: ${formatINR(val)} (${pct}%)`;
          },
        },
      },
    },
  };

  const barData = yearlyBar
    ? {
        labels: yearlyBar.labels,
        datasets: [
          {
            label: yearlyBar.primaryLabel,
            data: yearlyBar.primaryValues,
            backgroundColor: '#1E293B',
            borderRadius: 3,
          },
          {
            label: yearlyBar.secondaryLabel,
            data: yearlyBar.secondaryValues,
            backgroundColor: '#059669',
            borderRadius: 3,
          },
        ],
      }
    : null;

  const barOptions: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {
        stacked: true,
        grid: { display: false },
        ticks: { color: '#64748B', font: { size: 11 } },
      },
      y: {
        stacked: true,
        grid: { color: '#F1F5F9' },
        ticks: {
          color: '#64748B',
          font: { size: 11 },
          callback: (val) => formatCompactINR(Number(val)),
        },
      },
    },
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          boxWidth: 10,
          boxHeight: 10,
          color: '#475569',
          font: { size: 12 },
        },
      },
      tooltip: {
        backgroundColor: '#0F172A',
        padding: 10,
        cornerRadius: 6,
        callbacks: {
          label: (ctx) => ` ${ctx.dataset.label}: ${formatINR(Number(ctx.raw ?? 0))}`,
        },
      },
    },
  };

  return (
    <div className="rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-sm font-semibold text-[#0F172A]">{title}</h2>

        {yearlyBar && (
          <div
            role="group"
            aria-label="Chart view toggle"
            className="inline-flex rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-0.5"
          >
            <button
              type="button"
              onClick={() => setView('doughnut')}
              className={`rounded px-2.5 py-1 text-xs font-medium transition-colors ${
                view === 'doughnut'
                  ? 'bg-[#FFFFFF] text-[#0F172A] shadow-xs'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              Breakdown
            </button>
            <button
              type="button"
              onClick={() => setView('bar')}
              className={`rounded px-2.5 py-1 text-xs font-medium transition-colors ${
                view === 'bar'
                  ? 'bg-[#FFFFFF] text-[#0F172A] shadow-xs'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              Yearly Trend
            </button>
          </div>
        )}
      </div>

      {view === 'doughnut' || !barData ? (
        <div className="grid items-center gap-6 sm:grid-cols-2">
          <div className="relative mx-auto h-48 w-48">
            <Doughnut data={doughnutData} options={doughnutOptions} />
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-[11px] font-medium uppercase tracking-wider text-[#64748B]">
                Total
              </span>
              <span className="tabular-nums text-sm font-bold text-[#0F172A]">
                {formatCompactINR(total)}
              </span>
            </div>
          </div>

          <div className="space-y-3">
            <div className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-3">
              <div className="flex items-center justify-between text-xs text-[#475569]">
                <span className="flex items-center gap-2 font-medium">
                  <span className="h-2.5 w-2.5 rounded-sm bg-[#1E293B]" />
                  {doughnut.labels[0]}
                </span>
                <span className="tabular-nums font-semibold text-[#0F172A]">
                  {primaryPct}%
                </span>
              </div>
              <p className="tabular-nums mt-1 text-sm font-bold text-[#0F172A]">
                {formatINR(doughnut.values[0])}
              </p>
            </div>

            <div className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-3">
              <div className="flex items-center justify-between text-xs text-[#475569]">
                <span className="flex items-center gap-2 font-medium">
                  <span className="h-2.5 w-2.5 rounded-sm bg-[#059669]" />
                  {doughnut.labels[1]}
                </span>
                <span className="tabular-nums font-semibold text-[#059669]">
                  {secondaryPct}%
                </span>
              </div>
              <p className="tabular-nums mt-1 text-sm font-bold text-[#059669]">
                {formatINR(doughnut.values[1])}
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="h-64 w-full">
          <Bar data={barData} options={barOptions} />
        </div>
      )}
    </div>
  );
}
