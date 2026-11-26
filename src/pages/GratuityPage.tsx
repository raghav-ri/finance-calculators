import { useEffect, useMemo, useState } from 'react';
import { BreakdownTable, type TableColumn, type TableRowData } from '../components/BreakdownTable';
import { EditorialGuide } from '../components/EditorialGuide';
import { FinanceChart } from '../components/FinanceChart';
import { MetricCard } from '../components/MetricCard';
import { NumberSliderInput } from '../components/NumberSliderInput';
import { GRATUITY_GUIDE } from '../data/editorialContent';
import { calculateGratuity } from '../utils/calculators';
import { formatCompactINR, formatINR } from '../utils/formatters';

export function GratuityPage() {
  const [monthlyBasicPlusDa, setMonthlyBasicPlusDa] = useState(60_000);
  const [yearsOfService, setYearsOfService] = useState(7);
  const [additionalMonths, setAdditionalMonths] = useState(4);

  useEffect(() => {
    document.title = 'Gratuity Calculator (India — 15/26 Formula) — RupeeLedger';
  }, []);

  const result = useMemo(
    () =>
      calculateGratuity({
        monthlyBasicPlusDa,
        yearsOfService,
        additionalMonths,
      }),
    [monthlyBasicPlusDa, yearsOfService, additionalMonths],
  );

  const columns: TableColumn[] = [
    { key: 'years', header: 'Completed Service', align: 'left' },
    { key: 'gratuityAmount', header: 'Gratuity Payable', align: 'right', highlightEmerald: true },
    { key: 'taxFreePortion', header: 'Tax-Free (Sec 10(10))', align: 'right' },
    { key: 'taxablePortion', header: 'Taxable Amount', align: 'right' },
  ];

  const rows: TableRowData[] = result.milestones.map((row) => ({
    id: row.years,
    cells: {
      years:
        row.years === result.roundedYears
          ? `${row.years} Years (Selected)`
          : `${row.years} Years`,
      gratuityAmount: formatINR(row.gratuityAmount),
      taxFreePortion: formatINR(row.taxFreePortion),
      taxablePortion: formatINR(row.taxablePortion),
    },
  }));

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div className="border-b border-[#E2E8F0] pb-4">
        <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
          Gratuity Calculator (India)
        </h1>
        <p className="mt-1 text-sm text-[#475569]">
          Estimate statutory gratuity under the Payment of Gratuity Act, 1972: (Basic + DA) × 15 / 26 × Completed Years.
        </p>
      </div>

      {/* 2-Column Calculator Workspace */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Column: Inputs */}
        <section
          aria-label="Gratuity Inputs"
          className="space-y-6 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] p-5 sm:p-6 lg:col-span-5"
        >
          <NumberSliderInput
            id="gratuity-salary"
            label="Last Drawn Monthly (Basic + DA)"
            value={monthlyBasicPlusDa}
            min={10_000}
            max={5_00_000}
            step={1_000}
            onChange={setMonthlyBasicPlusDa}
            unitType="currency"
            presets={[
              { label: '₹40,000', value: 40_000 },
              { label: '₹60,000', value: 60_000 },
              { label: '₹1,00,000', value: 1_00_000 },
              { label: '₹1,50,000', value: 1_50_000 },
            ]}
          />

          <NumberSliderInput
            id="gratuity-years"
            label="Years of Continuous Service"
            value={yearsOfService}
            min={1}
            max={40}
            step={1}
            onChange={setYearsOfService}
            unitType="years"
            presets={[
              { label: '5 Yrs', value: 5 },
              { label: '7 Yrs', value: 7 },
              { label: '10 Yrs', value: 10 },
              { label: '15 Yrs', value: 15 },
            ]}
          />

          <NumberSliderInput
            id="gratuity-months"
            label="Additional Completed Months"
            value={additionalMonths}
            min={0}
            max={11}
            step={1}
            onChange={setAdditionalMonths}
            unitType="months"
            helperText={
              additionalMonths > 6
                ? `> 6 mos → rounds up to ${result.roundedYears} yrs`
                : `≤ 6 mos → counted as ${result.roundedYears} yrs`
            }
          />

          {/* Statutory Eligibility Notice */}
          <div
            className={`rounded-lg border p-4 text-xs leading-relaxed ${
              result.isEligibleStatutory
                ? 'border-[#059669]/30 bg-[#059669]/[0.04] text-[#0F172A]'
                : 'border-amber-300 bg-amber-50 text-amber-950'
            }`}
          >
            <p className="font-semibold">
              {result.isEligibleStatutory
                ? 'Eligible for Statutory Gratuity (5+ Years Completed)'
                : 'Below 5-Year Statutory Threshold'}
            </p>
            <p className="mt-1 opacity-90">
              {result.isEligibleStatutory
                ? `Service of ${yearsOfService} yrs ${additionalMonths} mos counts as ${result.roundedYears} completed years under the > 6 months round-up rule.`
                : 'Under the Payment of Gratuity Act, 5 continuous years are required (waived only in case of death or permanent disablement). Projection shown for reference.'}
            </p>
          </div>
        </section>

        {/* Right Column: Outputs */}
        <section aria-label="Gratuity Results" className="space-y-5 lg:col-span-7">
          <div className="grid gap-3 sm:grid-cols-3">
            <MetricCard
              label="Payable Gratuity"
              value={formatINR(result.gratuityAmount)}
              subValue={`${formatCompactINR(result.gratuityAmount)} (${result.roundedYears} yrs)`}
              accent="emerald"
              highlight
            />
            <MetricCard
              label="Tax-Free (Sec 10(10))"
              value={formatINR(result.taxFreeAmount)}
              subValue="Up to ₹20 Lakh lifetime cap"
              accent="navy"
            />
            <MetricCard
              label="Taxable Portion"
              value={formatINR(result.taxableAmount)}
              subValue={
                result.taxableAmount === 0
                  ? 'Fully exempt from Income Tax'
                  : 'Taxed at slab rate'
              }
            />
          </div>

          <FinanceChart
            title="Tax-Free vs. Taxable Gratuity Breakdown"
            doughnut={{
              labels: ['Tax-Free Gratuity', 'Taxable Above ₹20L'],
              values: [result.taxFreeAmount, result.taxableAmount],
            }}
            yearlyBar={{
              labels: result.milestones.map((m) => `${m.years} Yrs`),
              primaryLabel: 'Tax-Free Portion',
              primaryValues: result.milestones.map((m) => m.taxFreePortion),
              secondaryLabel: 'Taxable Portion',
              secondaryValues: result.milestones.map((m) => m.taxablePortion),
            }}
            defaultView="bar"
          />

          <BreakdownTable
            title="Service Tenure Gratuity Milestones"
            subtitle={`Computed at Basic + DA of ${formatINR(monthlyBasicPlusDa)}/month`}
            columns={columns}
            rows={rows}
            initialVisibleCount={7}
          />
        </section>
      </div>

      {/* Editorial Guide & FAQs */}
      <EditorialGuide guide={GRATUITY_GUIDE} />
    </div>
  );
}
