import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export function AboutPage() {
  useEffect(() => {
    document.title = 'About Us — Finance Calculator (RupeeLedger)';
  }, []);

  return (
    <article className="mx-auto max-w-3xl space-y-6 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] p-6 sm:p-8">
      <div className="border-b border-[#E2E8F0] pb-4">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#059669]">
          About Us
        </span>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
          About Finance Calculator (RupeeLedger)
        </h1>
      </div>

      <div className="space-y-4 text-sm leading-7 text-[#475569] sm:text-[15px]">
        <p>
          <strong>Finance Calculator</strong> (
          <a
            href="https://finance-calcultor.bond"
            className="font-semibold text-[#059669] hover:underline"
          >
            https://finance-calcultor.bond
          </a>
          ), powered by the RupeeLedger toolset, is a free, fast, browser-based financial
          planning platform built for Indian investors, homebuyers, and salaried
          professionals. Our mission is to make transparent, accurate personal finance
          math accessible in seconds without sign-ups, spreadsheets, or paywalls.
        </p>
        <p>
          Unlike generic calculators formatted in Western millions, every currency figure
          follows the Indian numbering standard—displaying exact amounts in Rupees, Lakhs,
          and Crores. All four core calculators run 100% client-side inside your browser:
        </p>

        <ul className="list-disc space-y-2 pl-5">
          <li>
            <Link to="/step-up-sip" className="font-semibold text-[#059669] hover:underline">
              Step-Up SIP Calculator
            </Link>
            : Compounds monthly while stepping up instalments every 12 months, with an
            optional 6% annual inflation adjustment to show real purchasing power.
          </li>
          <li>
            <Link to="/home-loan-emi" className="font-semibold text-[#059669] hover:underline">
              Home Loan EMI &amp; Prepayment Calculator
            </Link>
            : Uses monthly reducing-balance amortization and simulates extra monthly and
            annual lump-sum prepayments to quantify interest saved and tenure reduced.
          </li>
          <li>
            <Link to="/ppf" className="font-semibold text-[#059669] hover:underline">
              PPF Calculator
            </Link>
            : Models annual compounding at the Government of India rate (default 7.1%
            p.a.) across the 15-year lock-in and 5-year extension blocks.
          </li>
          <li>
            <Link to="/gratuity" className="font-semibold text-[#059669] hover:underline">
              Gratuity Calculator
            </Link>
            : Applies the statutory Payment of Gratuity Act, 1972 formula{' '}
            <code className="rounded bg-[#F8FAFC] px-1.5 py-0.5 text-xs text-[#0F172A]">
              (Basic + DA) × 15/26 × Completed Years
            </code>
            , including the greater-than-6-months round-up rule and the Section 10(10) ₹20
            Lakh tax-free limit.
          </li>
        </ul>

        <h2 className="pt-2 text-lg font-bold text-[#0F172A]">
          Privacy-First Architecture
        </h2>
        <p>
          Because calculations execute locally in JavaScript inside your web browser, zero
          personal salary, loan, or investment numbers are transmitted to any server or
          stored in any database. For questions or feedback, reach out via our{' '}
          <Link to="/contact" className="font-semibold text-[#059669] hover:underline">
            Contact Us
          </Link>{' '}
          page.
        </p>
      </div>
    </article>
  );
}
