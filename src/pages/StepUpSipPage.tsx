import { useEffect, useMemo, useState } from 'react';
import { BreakdownTable, type TableColumn, type TableRowData } from '../components/BreakdownTable';
import { EditorialGuide } from '../components/EditorialGuide';
import { FinanceChart } from '../components/FinanceChart';
import { MetricCard } from '../components/MetricCard';
import { NumberSliderInput } from '../components/NumberSliderInput';
import { STEP_UP_SIP_GUIDE } from '../data/editorialContent';
import { calculateStepUpSip } from '../utils/calculators';
import { formatCompactINR, formatINR } from '../utils/formatters';

export function StepUpSipPage() {
  const [monthlyInvestment, setMonthlyInvestment] = useState(15_000);
  const [annualStepUpPercent, setAnnualStepUpPercent] = useState(10);
  const [expectedAnnualReturnPercent, setExpectedAnnualReturnPercent] = useState(12);
  const [tenureYears, setTenureYears] = useState(15);
  const [adjustForInflation, setAdjustForInflation] = useState(false);

  useEffect(() => {
    document.title = 'Step-Up SIP Calculator (India) — RupeeLedger';
  }, []);

  const result = useMemo(
    () =>
      calculateStepUpSip({
        monthlyInvestment,
        annualStepUpPercent,
        expectedAnnualReturnPercent,
        tenureYears,
        adjustForInflation,
        inflationRatePercent: 6,
      }),
    [
      monthlyInvestment,
      annualStepUpPercent,
      expectedAnnualReturnPercent,
      tenureYears,
      adjustForInflation,
    ],
  );

  const columns: TableColumn[] = [
    { key: 'year', header: 'Year', align: 'left' },
    { key: 'monthlySip', header: 'Monthly SIP', align: 'right' },
    { key: 'annualContribution', header: 'Yearly Deposit', align: 'right' },
    {
      key: 'cumulativeInvested',
      header: adjustForInflation ? "Invested (Today's ₹)" : 'Total Invested',
      align: 'right',
    },
    {
      key: 'yearEndValue',
      header: adjustForInflation ? 'Real Value (6% Inf.)' : 'Year-End Value',
      align: 'right',
      highlightEmerald: true,
    },
  ];

  const rows: TableRowData[] = result.yearlyBreakdown.map((row) => ({
    id: row.year,
    cells: {
      year: `Year ${row.year}`,
      monthlySip: formatINR(row.monthlySip),
      annualContribution: formatINR(row.annualContribution),
      cumulativeInvested: formatINR(
        adjustForInflation ? row.inflationAdjustedInvested : row.cumulativeInvested,
      ),
      yearEndValue: formatINR(
        adjustForInflation ? row.inflationAdjustedValue : row.yearEndValue,
      ),
    },
  }));

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div className="border-b border-[#E2E8F0] pb-4">
        <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
          Step-Up SIP Calculator
        </h1>
        <p className="mt-1 text-sm text-[#475569]">
          Project mutual fund wealth with annual top-ups every 12 months and optional 6% inflation adjustment.
        </p>
      </div>

      {/* 2-Column Calculator Workspace */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Column: Inputs */}
        <section
          aria-label="Step-Up SIP Inputs"
          className="space-y-6 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] p-5 sm:p-6 lg:col-span-5"
        >
          <NumberSliderInput
            id="sip-monthly"
            label="Monthly SIP Amount"
            value={monthlyInvestment}
            min={500}
            max={2_00_000}
            step={500}
            onChange={setMonthlyInvestment}
            unitType="currency"
            presets={[
              { label: '₹5,000', value: 5_000 },
              { label: '₹15,000', value: 15_000 },
              { label: '₹25,000', value: 25_000 },
              { label: '₹50,000', value: 50_000 },
            ]}
          />

          <NumberSliderInput
            id="sip-stepup"
            label="Annual Step-Up"
            value={annualStepUpPercent}
            min={0}
            max={50}
            step={1}
            onChange={setAnnualStepUpPercent}
            unitType="percent"
            presets={[
              { label: '0%', value: 0 },
              { label: '5%', value: 5 },
              { label: '10%', value: 10 },
              { label: '15%', value: 15 },
            ]}
          />

          <NumberSliderInput
            id="sip-return"
            label="Expected Return Rate (p.a.)"
            value={expectedAnnualReturnPercent}
            min={1}
            max={30}
            step={0.5}
            onChange={setExpectedAnnualReturnPercent}
            unitType="percent"
            presets={[
              { label: '10%', value: 10 },
              { label: '12%', value: 12 },
              { label: '14%', value: 14 },
              { label: '15%', value: 15 },
            ]}
          />

          <NumberSliderInput
            id="sip-tenure"
            label="Investment Tenure"
            value={tenureYears}
            min={1}
            max={40}
            step={1}
            onChange={setTenureYears}
            unitType="years"
            presets={[
              { label: '5 Yrs', value: 5 },
              { label: '10 Yrs', value: 10 },
              { label: '15 Yrs', value: 15 },
              { label: '20 Yrs', value: 20 },
            ]}
          />

          {/* Adjust for Inflation (6%) Toggle */}
          <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <label
                  htmlFor="inflation-toggle"
                  className="text-sm font-semibold text-[#0F172A] cursor-pointer"
                >
                  Adjust for Inflation (6%)
                </label>
                <p className="mt-0.5 text-xs text-[#475569]">
                  Discount future corpus into today’s purchasing power.
                </p>
              </div>
              <button
                id="inflation-toggle"
                type="button"
                role="switch"
                aria-checked={adjustForInflation}
                onClick={() => setAdjustForInflation((prev) => !prev)}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border transition-colors ${
                  adjustForInflation
                    ? 'border-[#059669] bg-[#059669]'
                    : 'border-[#CBD5E1] bg-[#E2E8F0]'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-[#FFFFFF] transition-transform ${
                    adjustForInflation ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
            {adjustForInflation && (
              <div className="tabular-nums mt-2.5 space-y-1 border-t border-[#E2E8F0] pt-2 text-xs text-[#475569]">
                <p>
                  Nominal Invested:{' '}
                  <span className="font-semibold text-[#0F172A]">
                    {formatINR(result.nominalTotalInvested)}
                  </span>{' '}
                  ({formatCompactINR(result.nominalTotalInvested)})
                </p>
                <p>
                  Nominal Corpus:{' '}
                  <span className="font-semibold text-[#0F172A]">
                    {formatINR(result.nominalTotalValue)}
                  </span>{' '}
                  ({formatCompactINR(result.nominalTotalValue)})
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Right Column: Outputs */}
        <section aria-label="Step-Up SIP Results" className="space-y-5 lg:col-span-7">
          {/* Summary Metrics */}
          <div className="grid gap-3 sm:grid-cols-3">
            <MetricCard
              label={adjustForInflation ? "Invested (Today's ₹)" : 'Total Invested'}
              value={formatINR(result.totalInvested)}
              subValue={formatCompactINR(result.totalInvested)}
              accent="navy"
            />
            <MetricCard
              label={adjustForInflation ? 'Real Gains (6% Inf.)' : 'Estimated Returns'}
              value={formatINR(result.estimatedReturns)}
              subValue={formatCompactINR(result.estimatedReturns)}
              accent="emerald"
            />
            <MetricCard
              label={adjustForInflation ? 'Inflation-Adj. Value' : 'Total Corpus'}
              value={formatINR(result.totalValue)}
              subValue={`${formatCompactINR(result.totalValue)} (${result.wealthMultiplier.toFixed(2)}×)`}
              accent="emerald"
              highlight
            />
          </div>

          {/* Chart */}
          <FinanceChart
            title={
              adjustForInflation
                ? 'Inflation-Adjusted Wealth Composition'
                : 'Invested Capital vs. Estimated Returns'
            }
            doughnut={{
              labels: [
                adjustForInflation ? "Invested (Today's ₹)" : 'Total Invested',
                adjustForInflation ? 'Real Returns' : 'Estimated Returns',
              ],
              values: [result.totalInvested, result.estimatedReturns],
            }}
            yearlyBar={{
              labels: result.yearlyBreakdown.map((r) => `Y${r.year}`),
              primaryLabel: adjustForInflation ? "Invested (Today's ₹)" : 'Total Invested',
              primaryValues: result.yearlyBreakdown.map((r) =>
                adjustForInflation ? r.inflationAdjustedInvested : r.cumulativeInvested,
              ),
              secondaryLabel: adjustForInflation ? 'Real Wealth Gain' : 'Estimated Returns',
              secondaryValues: result.yearlyBreakdown.map((r) =>
                Math.max(
                  0,
                  adjustForInflation
                    ? r.inflationAdjustedValue - r.inflationAdjustedInvested
                    : r.yearEndValue - r.cumulativeInvested,
                ),
              ),
            }}
          />

          {/* Expandable Year-by-Year Table */}
          <BreakdownTable
            title="Year-by-Year Step-Up Schedule"
            subtitle={`Final year monthly SIP reaches ${formatINR(
              result.yearlyBreakdown[result.yearlyBreakdown.length - 1].monthlySip,
            )}`}
            columns={columns}
            rows={rows}
          />
        </section>
      </div>

      {/* Editorial Guide & FAQs */}
      <EditorialGuide guide={STEP_UP_SIP_GUIDE} />
    </div>
  );
}
