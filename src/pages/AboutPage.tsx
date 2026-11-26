import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export function AboutPage() {
  useEffect(() => {
    document.title = 'About Us — RupeeLedger';
  }, []);

  return (
    <article className="mx-auto max-w-3xl space-y-6 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] p-6 sm:p-8">
      <div className="border-b border-[#E2E8F0] pb-4">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#059669]">
          About RupeeLedger
        </span>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
          Built for Clarity in Indian Personal Finance
        </h1>
      </div>

      <div className="space-y-4 text-sm leading-7 text-[#475569] sm:text-[15px]">
        <p>
          RupeeLedger is an independent financial calculation toolkit designed specifically
          for Indian investors, homebuyers, and salaried professionals. Unlike generic
          calculators formatted in Western millions, every number on RupeeLedger follows
          the Indian numbering system—displaying exact figures in Rupees, Lakhs, and Crores.
        </p>
        <p>
          Our four core tools—the{' '}
          <Link to="/step-up-sip" className="font-semibold text-[#059669] hover:underline">
            Step-Up SIP Calculator
          </Link>
          ,{' '}
          <Link to="/home-loan-emi" className="font-semibold text-[#059669] hover:underline">
            Home Loan EMI &amp; Prepayment Calculator
          </Link>
          ,{' '}
          <Link to="/ppf" className="font-semibold text-[#059669] hover:underline">
            PPF Calculator
          </Link>
          , and{' '}
          <Link to="/gratuity" className="font-semibold text-[#059669] hover:underline">
            Gratuity Calculator
          </Link>
          —run 100% locally in your browser. Zero personal financial inputs are transmitted
          to any server or stored in any database.
        </p>

        <h2 className="pt-2 text-lg font-bold text-[#0F172A]">
          Calculation Methodology
        </h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Step-Up SIP:</strong> Compounds monthly while stepping up monthly
            instalments every 12 months, with an optional 6% annual inflation discount.
          </li>
          <li>
            <strong>Home Loan EMI:</strong> Uses standard monthly reducing-balance
            amortization and simulates extra monthly and annual lump-sum prepayments to
            quantify exact interest saved and tenure reduced.
          </li>
          <li>
            <strong>PPF:</strong> Uses annual compounding at the Government of India rate
            (default 7.1% p.a.) across the 15-year lock-in and 5-year extension blocks.
          </li>
          <li>
            <strong>Gratuity:</strong> Implements the statutory Payment of Gratuity Act,
            1972 formula <code className="rounded bg-[#F8FAFC] px-1.5 py-0.5 text-xs text-[#0F172A]">(Basic + DA) × 15/26 × Completed Years</code>,
            including the greater-than-6-months round-up rule and Section 10(10) ₹20 Lakh
            exemption cap.
          </li>
        </ul>
      </div>
    </article>
  );
}
