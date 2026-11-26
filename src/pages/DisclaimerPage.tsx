import { useEffect } from 'react';

export function DisclaimerPage() {
  useEffect(() => {
    document.title = 'Disclaimer — RupeeLedger';
  }, []);

  return (
    <article className="mx-auto max-w-3xl space-y-6 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] p-6 sm:p-8">
      <div className="border-b border-[#E2E8F0] pb-4">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#059669]">
          Important Notice
        </span>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
          Educational Use &amp; Financial Disclaimer
        </h1>
      </div>

      <div className="space-y-4 text-sm leading-7 text-[#475569] sm:text-[15px]">
        <div className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-4 font-medium text-[#0F172A]">
          All calculators, projections, amortization tables, and editorial articles on
          RupeeLedger are provided strictly for <strong>educational and informational purposes only</strong>.
          Nothing on this website constitutes investment, tax, legal, or financial advice.
        </div>

        <h2 className="text-base font-bold text-[#0F172A]">
          1. No SEBI-Registered Investment Advice
        </h2>
        <p>
          RupeeLedger is not a SEBI-registered investment advisor, broker, or chartered
          accountancy firm. Mutual fund returns, inflation rates, and interest scenarios are
          illustrative mathematical projections and do not guarantee future performance.
        </p>

        <h2 className="text-base font-bold text-[#0F172A]">
          2. Variance From Actual Bank or Employer Statements
        </h2>
        <p>
          Actual home loan EMIs, PPF interest credits, and gratuity payouts may differ
          slightly from calculator estimates due to lender day-count conventions, reset
          dates, mid-year interest rate revisions by the Ministry of Finance, exact date of
          deposit (before or after the 5th of the month in PPF), or specific employer
          trust rules.
        </p>

        <h2 className="text-base font-bold text-[#0F172A]">
          3. Tax Rules Subject to Statutory Amendments
        </h2>
        <p>
          References to Indian Income Tax provisions—including LTCG/STCG rates, Section 80C,
          Section 24(b), and Section 10(10)—reflect general rules at the time of writing and
          are subject to change in Union Budgets and Finance Acts. Always consult a qualified
          Chartered Accountant (CA) or financial planner before making major financial
          commitments.
        </p>
      </div>
    </article>
  );
}
