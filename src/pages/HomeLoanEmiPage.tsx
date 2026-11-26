import { useEffect, useMemo, useState } from 'react';
import { BreakdownTable, type TableColumn, type TableRowData } from '../components/BreakdownTable';
import { EditorialGuide } from '../components/EditorialGuide';
import { FinanceChart } from '../components/FinanceChart';
import { MetricCard } from '../components/MetricCard';
import { NumberSliderInput } from '../components/NumberSliderInput';
import { HOME_LOAN_EMI_GUIDE } from '../data/editorialContent';
import { calculateHomeLoanEmi } from '../utils/calculators';
import {
  formatCompactINR,
  formatINR,
  formatTenureFromMonths,
} from '../utils/formatters';

export function HomeLoanEmiPage() {
  const [loanAmount, setLoanAmount] = useState(50_00_000);
  const [annualInterestRatePercent, setAnnualInterestRatePercent] = useState(8.5);
  const [tenureYears, setTenureYears] = useState(20);
  const [extraMonthlyPayment, setExtraMonthlyPayment] = useState(5_000);
  const [annualLumpSumPrepayment, setAnnualLumpSumPrepayment] = useState(50_000);

  useEffect(() => {
    document.title = 'Home Loan EMI & Prepayment Calculator (India) — RupeeLedger';
  }, []);

  const result = useMemo(
    () =>
      calculateHomeLoanEmi({
        loanAmount,
        annualInterestRatePercent,
        tenureYears,
        extraMonthlyPayment,
        annualLumpSumPrepayment,
      }),
    [
      loanAmount,
      annualInterestRatePercent,
      tenureYears,
      extraMonthlyPayment,
      annualLumpSumPrepayment,
    ],
  );

  const hasPrepayment = extraMonthlyPayment > 0 || annualLumpSumPrepayment > 0;

  const columns: TableColumn[] = [
    { key: 'year', header: 'Year', align: 'left' },
    { key: 'principalPaid', header: 'Principal (EMI)', align: 'right' },
    { key: 'prepaymentPaid', header: 'Prepayment', align: 'right', highlightEmerald: true },
    { key: 'interestPaid', header: 'Interest Paid', align: 'right' },
    { key: 'closingBalance', header: 'Closing Balance', align: 'right' },
  ];

  const rows: TableRowData[] = result.yearlyBreakdown.map((row) => ({
    id: row.year,
    cells: {
      year: `Year ${row.year}`,
      principalPaid: formatINR(row.principalPaid),
      prepaymentPaid: formatINR(row.prepaymentPaid),
      interestPaid: formatINR(row.interestPaid),
      closingBalance: formatINR(row.closingBalance),
    },
  }));

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div className="border-b border-[#E2E8F0] pb-4">
        <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
          Home Loan EMI &amp; Prepayment Calculator
        </h1>
        <p className="mt-1 text-sm text-[#475569]">
          Compute your monthly EMI and see exact interest saved and months shaved off via extra payments.
        </p>
      </div>

      {/* 2-Column Calculator Workspace */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Column: Inputs */}
        <section
          aria-label="Home Loan Inputs"
          className="space-y-6 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] p-5 sm:p-6 lg:col-span-5"
        >
          <NumberSliderInput
            id="loan-amount"
            label="Home Loan Amount"
            value={loanAmount}
            min={5_00_000}
            max={5_00_00_000}
            step={1_00_000}
            onChange={setLoanAmount}
            unitType="currency"
            presets={[
              { label: '₹25 L', value: 25_00_000 },
              { label: '₹50 L', value: 50_00_000 },
              { label: '₹75 L', value: 75_00_000 },
              { label: '₹1 Cr', value: 1_00_00_000 },
            ]}
          />

          <NumberSliderInput
            id="loan-rate"
            label="Interest Rate (p.a.)"
            value={annualInterestRatePercent}
            min={6}
            max={15}
            step={0.1}
            onChange={setAnnualInterestRatePercent}
            unitType="percent"
            presets={[
              { label: '8.25%', value: 8.25 },
              { label: '8.5%', value: 8.5 },
              { label: '9.0%', value: 9.0 },
              { label: '9.5%', value: 9.5 },
            ]}
          />

          <NumberSliderInput
            id="loan-tenure"
            label="Loan Tenure"
            value={tenureYears}
            min={1}
            max={30}
            step={1}
            onChange={setTenureYears}
            unitType="years"
            presets={[
              { label: '10 Yrs', value: 10 },
              { label: '15 Yrs', value: 15 },
              { label: '20 Yrs', value: 20 },
              { label: '25 Yrs', value: 25 },
            ]}
          />

          {/* Prepayment Section */}
          <div className="space-y-5 border-t border-[#E2E8F0] pt-5">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#059669]">
                Prepayment Accelerator
              </h2>
              {hasPrepayment && (
                <button
                  type="button"
                  onClick={() => {
                    setExtraMonthlyPayment(0);
                    setAnnualLumpSumPrepayment(0);
                  }}
                  className="text-xs font-medium text-[#475569] hover:text-[#0F172A] hover:underline"
                >
                  Reset Prepayments
                </button>
              )}
            </div>

            <NumberSliderInput
              id="extra-monthly"
              label="Extra Monthly Payment"
              value={extraMonthlyPayment}
              min={0}
              max={1_00_000}
              step={1_000}
              onChange={setExtraMonthlyPayment}
              unitType="currency"
              presets={[
                { label: '₹0', value: 0 },
                { label: '₹5,000', value: 5_000 },
                { label: '₹10,000', value: 10_000 },
                { label: '₹25,000', value: 25_000 },
              ]}
            />

            <NumberSliderInput
              id="annual-lumpsum"
              label="Annual Lump-Sum Prepayment"
              value={annualLumpSumPrepayment}
              min={0}
              max={10_00_000}
              step={10_000}
              onChange={setAnnualLumpSumPrepayment}
              unitType="currency"
              presets={[
                { label: '₹0', value: 0 },
                { label: '₹50,000', value: 50_000 },
                { label: '₹1 L', value: 1_00_000 },
                { label: '₹2 L', value: 2_00_000 },
              ]}
            />
          </div>
        </section>

        {/* Right Column: Outputs */}
        <section aria-label="Home Loan Results" className="space-y-5 lg:col-span-7">
          {/* Primary Summary Metrics */}
          <div className="grid gap-3 sm:grid-cols-2">
            <MetricCard
              label="Standard Monthly EMI"
              value={formatINR(result.monthlyEmi)}
              subValue={
                extraMonthlyPayment > 0
                  ? `Total monthly outgo: ${formatINR(result.monthlyEmi + extraMonthlyPayment)}`
                  : `Original tenure: ${formatTenureFromMonths(result.baselineMonths)}`
              }
              accent="navy"
            />
            <MetricCard
              label="Total Interest Saved"
              value={formatINR(result.totalInterestSaved)}
              subValue={
                result.monthsSaved > 0
                  ? `${formatCompactINR(result.totalInterestSaved)} saved • Tenure reduced by ${formatTenureFromMonths(result.monthsSaved)} (${result.monthsSaved} mos)`
                  : 'Add extra monthly or annual prepayments to save interest'
              }
              accent="emerald"
              highlight={result.totalInterestSaved > 0}
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <MetricCard
              label="Actual Total Interest"
              value={formatINR(result.actualTotalInterest)}
              subValue={`Without prepay: ${formatCompactINR(result.baselineTotalInterest)}`}
            />
            <MetricCard
              label="Total Payment"
              value={formatINR(result.actualTotalPayment)}
              subValue={formatCompactINR(result.actualTotalPayment)}
            />
            <MetricCard
              label="Revised Loan Closure"
              value={formatTenureFromMonths(result.actualMonths)}
              subValue={
                result.monthsSaved > 0
                  ? `Down from ${tenureYears} yrs (${result.actualMonths} mos)`
                  : `${result.actualMonths} monthly EMIs`
              }
              accent={result.monthsSaved > 0 ? 'emerald' : 'neutral'}
            />
          </div>

          {/* Chart */}
          <FinanceChart
            title="Principal vs. Interest Outgo"
            doughnut={{
              labels: ['Loan Principal', 'Total Interest Paid'],
              values: [result.loanAmount, result.actualTotalInterest],
            }}
            yearlyBar={{
              labels: result.yearlyBreakdown.map((r) => `Y${r.year}`),
              primaryLabel: 'Principal + Prepay',
              primaryValues: result.yearlyBreakdown.map(
                (r) => r.principalPaid + r.prepaymentPaid,
              ),
              secondaryLabel: 'Interest Paid',
              secondaryValues: result.yearlyBreakdown.map((r) => r.interestPaid),
            }}
          />

          {/* Amortization Table */}
          <BreakdownTable
            title="Year-by-Year Amortization Schedule"
            subtitle={`Loan closes in Year ${result.yearlyBreakdown.length} (${formatTenureFromMonths(
              result.actualMonths,
            )})`}
            columns={columns}
            rows={rows}
          />
        </section>
      </div>

      {/* Editorial Guide & FAQs */}
      <EditorialGuide guide={HOME_LOAN_EMI_GUIDE} />
    </div>
  );
}
