import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export function DisclaimerPage() {
  useEffect(() => {
    document.title = 'Financial Disclaimer — Finance Calculator (RupeeLedger)';
  }, []);

  return (
    <article className="mx-auto max-w-3xl space-y-6 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] p-6 sm:p-8">
      <div className="border-b border-[#E2E8F0] pb-4">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#059669]">
          Important Notice
        </span>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
          Financial Disclaimer
        </h1>
      </div>

      <div className="space-y-4 text-sm leading-7 text-[#475569] sm:text-[15px]">
        <div className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-4 font-medium text-[#0F172A]">
          All calculators, projections, amortization schedules, and editorial guides on{' '}
          <strong>Finance Calculator (https://finance-calcultor.bond)</strong> are
          mathematical estimates provided strictly for{' '}
          <strong>informational and educational purposes only</strong>. Nothing on this
          website constitutes professional financial, tax, legal, or investment advice.
        </div>

        <h2 className="text-base font-bold text-[#0F172A]">
          1. Not Professional Financial or Investment Advice
        </h2>
        <p>
          Finance Calculator (RupeeLedger) is not a SEBI-registered investment advisor,
          bank, non-banking financial company (NBFC), or chartered accountancy practice.
          Mutual fund return assumptions, inflation adjustments, and compounding outputs are
          illustrative projections and do not guarantee future market returns.
        </p>

        <h2 className="text-base font-bold text-[#0F172A]">
          2. Variance From Actual Bank or Employer Statements
        </h2>
        <p>
          Actual home loan EMIs, prepayment savings, PPF maturity balances, and gratuity
          payouts may vary from estimates shown here due to lender day-count conventions,
          interest rate reset dates, Ministry of Finance quarterly PPF rate revisions, the
          exact calendar date of monthly deposits, or employer-specific gratuity trust
          policies.
        </p>

        <h2 className="text-base font-bold text-[#0F172A]">
          3. Tax Laws &amp; Independent Consultation
        </h2>
        <p>
          References to Indian Income Tax provisions—including LTCG/STCG rates, Section
          80C, Section 24(b), and Section 10(10)—reflect general guidelines and may change
          with Finance Acts and Union Budgets. Always verify figures with your lender,
          employer HR/payroll team, or a qualified Chartered Accountant (CA) before making
          financial commitments. For inquiries, email{' '}
          <a
            href="mailto:contact@finance-calcultor.bond"
            className="font-semibold text-[#059669] hover:underline"
          >
            contact@finance-calcultor.bond
          </a>{' '}
          or visit{' '}
          <Link to="/about" className="font-semibold text-[#059669] hover:underline">
            About Us
          </Link>
          .
        </p>
      </div>
    </article>
  );
}
