import { useEffect, useMemo, useState } from 'react';
import { BreakdownTable, type TableColumn, type TableRowData } from '../components/BreakdownTable';
import { EditorialGuide } from '../components/EditorialGuide';
import { FinanceChart } from '../components/FinanceChart';
import { MetricCard } from '../components/MetricCard';
import { NumberSliderInput } from '../components/NumberSliderInput';
import { PPF_GUIDE } from '../data/editorialContent';
import { calculatePpf } from '../utils/calculators';
import { formatCompactINR, formatINR } from '../utils/formatters';

export function PpfPage() {
  const [yearlyInvestment, setYearlyInvestment] = useState(1_50_000);
  const [tenureYears, setTenureYears] = useState(15);
  const [annualInterestRatePercent, setAnnualInterestRatePercent] = useState(7.1);

  useEffect(() => {
    document.title = 'PPF Calculator (15-Year & Extension Blocks) — RupeeLedger';
  }, []);

  const result = useMemo(
    () =>
      calculatePpf({
        yearlyInvestment,
        tenureYears,
        annualInterestRatePercent,
      }),
    [yearlyInvestment, tenureYears, annualInterestRatePercent],
  );

  const columns: TableColumn[] = [
    { key: 'year', header: 'Year', align: 'left' },
    { key: 'openingBalance', header: 'Opening Balance', align: 'right' },
    { key: 'annualDeposit', header: 'Annual Deposit', align: 'right' },
    { key: 'interestEarned', header: 'Interest Earned', align: 'right', highlightEmerald: true },
    { key: 'closingBalance', header: 'Closing Balance', align: 'right' },
  ];

  const rows: TableRowData[] = result.yearlyBreakdown.map((row) => ({
    id: row.year,
    cells: {
      year: `Year ${row.year}`,
      openingBalance: formatINR(row.openingBalance),
      annualDeposit: formatINR(row.annualDeposit),
      interestEarned: formatINR(row.interestEarned),
      closingBalance: formatINR(row.closingBalance),
    },
  }));

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div className="border-b border-[#E2E8F0] pb-4">
        <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
          PPF Calculator (Public Provident Fund)
        </h1>
        <p className="mt-1 text-sm text-[#475569]">
          Calculate tax-free EEE maturity across the standard 15-year lock-in and 5-year extension blocks.
        </p>
      </div>

      {/* 2-Column Calculator Workspace */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Column: Inputs */}
        <section
          aria-label="PPF Inputs"
          className="space-y-6 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] p-5 sm:p-6 lg:col-span-5"
        >
          <NumberSliderInput
            id="ppf-yearly"
            label="Yearly Investment (Max ₹1.5L)"
            value={yearlyInvestment}
            min={500}
            max={1_50_000}
            step={500}
            onChange={setYearlyInvestment}
            unitType="currency"
            helperText={`~${formatINR(Math.round(yearlyInvestment / 12))}/mo`}
            presets={[
              { label: '₹50,000', value: 50_000 },
              { label: '₹1,00,000', value: 1_00_000 },
              { label: '₹1,50,000 (Max)', value: 1_50_000 },
            ]}
          />

          <NumberSliderInput
            id="ppf-tenure"
            label="Duration (15-Yr Lock-In + 5-Yr Blocks)"
            value={tenureYears}
            min={15}
            max={50}
            step={5}
            onChange={setTenureYears}
            unitType="years"
            presets={[
              { label: '15 Yrs', value: 15 },
              { label: '20 Yrs', value: 20 },
              { label: '25 Yrs', value: 25 },
              { label: '30 Yrs', value: 30 },
            ]}
          />

          <div className="space-y-2">
            <NumberSliderInput
              id="ppf-rate"
              label="Interest Rate (p.a. Compounded Annually)"
              value={annualInterestRatePercent}
              min={4}
              max={12}
              step={0.1}
              onChange={setAnnualInterestRatePercent}
              unitType="percent"
            />
            <div className="flex items-center justify-between text-xs text-[#475569]">
              <span>Default sovereign PPF rate: 7.1%</span>
              {annualInterestRatePercent !== 7.1 && (
                <button
                  type="button"
                  onClick={() => setAnnualInterestRatePercent(7.1)}
                  className="font-semibold text-[#059669] hover:underline"
                >
                  Reset to 7.1%
                </button>
              )}
            </div>
          </div>

          <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-xs leading-relaxed text-[#475569]">
            <p className="font-semibold text-[#0F172A]">Section 80C &amp; EEE Status</p>
            <p className="mt-1">
              Deposits up to ₹1,50,000/year qualify under Section 80C (Old Tax Regime).
              All annual interest and maturity proceeds remain 100% tax-free under both tax regimes.
            </p>
          </div>
        </section>

        {/* Right Column: Outputs */}
        <section aria-label="PPF Results" className="space-y-5 lg:col-span-7">
          <div className="grid gap-3 sm:grid-cols-3">
            <MetricCard
              label="Total Invested"
              value={formatINR(result.totalInvested)}
              subValue={formatCompactINR(result.totalInvested)}
              accent="navy"
            />
            <MetricCard
              label="Tax-Free Interest"
              value={formatINR(result.totalInterest)}
              subValue={formatCompactINR(result.totalInterest)}
              accent="emerald"
            />
            <MetricCard
              label="Maturity Value"
              value={formatINR(result.maturityValue)}
              subValue={`${formatCompactINR(result.maturityValue)} after ${tenureYears} yrs`}
              accent="emerald"
              highlight
            />
          </div>

          <FinanceChart
            title="Invested Principal vs. Tax-Free Interest"
            doughnut={{
              labels: ['Total Invested', 'Total Interest Earned'],
              values: [result.totalInvested, result.totalInterest],
            }}
            yearlyBar={{
              labels: result.yearlyBreakdown.map((r) => `Y${r.year}`),
              primaryLabel: 'Cumulative Invested',
              primaryValues: result.yearlyBreakdown.map((r) => r.cumulativeInvested),
              secondaryLabel: 'Cumulative Interest',
              secondaryValues: result.yearlyBreakdown.map(
                (r) => r.closingBalance - r.cumulativeInvested,
              ),
            }}
          />

          <BreakdownTable
            title="Year-by-Year PPF Ledger"
            subtitle="Assumes annual deposit before April 5 for full-year interest"
            columns={columns}
            rows={rows}
          />
        </section>
      </div>

      {/* Editorial Guide & FAQs */}
      <EditorialGuide guide={PPF_GUIDE} />
    </div>
  );
}
