import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export function ContactPage() {
  useEffect(() => {
    document.title = 'Contact Us — Finance Calculator (RupeeLedger)';
  }, []);

  return (
    <article className="mx-auto max-w-3xl space-y-6 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] p-6 sm:p-8">
      <div className="border-b border-[#E2E8F0] pb-4">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#059669]">
          Get in Touch
        </span>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
          Contact Us
        </h1>
        <p className="mt-1 text-sm text-[#475569]">
          Questions about a formula, tax update, or correction on Finance Calculator
          (finance-calcultor.bond)? Reach our editorial team directly using the contact
          details below.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-5">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[#0F172A]">
            Primary Contact Email
          </h2>
          <p className="mt-2 text-sm font-semibold">
            <a
              href="mailto:contact@finance-calcultor.bond"
              className="text-[#059669] hover:underline"
            >
              contact@finance-calcultor.bond
            </a>
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
            For formula feedback, bug reports, editorial inquiries, or AdSense &amp;
            partnership requests. Typical response time: 1–2 business days (IST).
          </p>
        </div>

        <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-5">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[#0F172A]">
            Website &amp; Region
          </h2>
          <p className="mt-2 text-sm font-medium text-[#0F172A]">
            https://finance-calcultor.bond
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
            Bengaluru, Karnataka, India — dedicated to Indian Rupee (₹) financial
            planning tools and educational guides.
          </p>
        </div>
      </div>

      <section className="space-y-3 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-5 text-sm leading-relaxed text-[#475569]">
        <h2 className="text-base font-bold text-[#0F172A]">
          How to Report a Calculation or Content Issue
        </h2>
        <p>
          When emailing{' '}
          <a
            href="mailto:contact@finance-calcultor.bond"
            className="font-semibold text-[#059669] hover:underline"
          >
            contact@finance-calcultor.bond
          </a>
          , please include the calculator URL (for example,{' '}
          <code className="rounded bg-[#FFFFFF] px-1.5 py-0.5 text-xs text-[#0F172A]">
            /home-loan-emi
          </code>
          ), the input values you entered, and the expected output so we can reproduce and
          verify the math quickly.
        </p>
        <p className="text-xs text-[#64748B]">
          Note: We do not offer personalized financial or tax advice via email. Please review
          our{' '}
          <Link to="/disclaimer" className="font-semibold text-[#059669] hover:underline">
            Financial Disclaimer
          </Link>{' '}
          and{' '}
          <Link to="/privacy-policy" className="font-semibold text-[#059669] hover:underline">
            Privacy Policy
          </Link>
          .
        </p>
      </section>
    </article>
  );
}
