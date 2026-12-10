import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export function PrivacyPolicyPage() {
  useEffect(() => {
    document.title = 'Privacy Policy — Finance Calculator (RupeeLedger)';
  }, []);

  return (
    <article className="mx-auto max-w-3xl space-y-6 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] p-6 sm:p-8">
      <div className="border-b border-[#E2E8F0] pb-4">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#059669]">
          Privacy &amp; Data Protection
        </span>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
          Privacy Policy
        </h1>
        <p className="mt-1 text-xs text-[#64748B]">
          Effective for https://finance-calcultor.bond • Last Updated: December 2026
        </p>
      </div>

      <div className="space-y-4 text-sm leading-7 text-[#475569] sm:text-[15px]">
        <h2 className="text-base font-bold text-[#0F172A]">
          1. Client-Side Financial Calculations (No Data Storage)
        </h2>
        <p>
          Finance Calculator (<strong>https://finance-calcultor.bond</strong>) does not
          require user accounts, logins, or databases. All numbers you enter into our
          Step-Up SIP, Home Loan EMI, PPF, and Gratuity calculators—such as monthly SIP
          amounts, loan principals, interest rates, or salary figures—are processed
          exclusively client-side in your web browser. We never transmit, collect, or store
          your personal financial inputs on any server.
        </p>

        <h2 className="text-base font-bold text-[#0F172A]">
          2. Third-Party Cookies &amp; Google AdSense
        </h2>
        <p>
          This website uses Google AdSense to display advertisements. Third-party vendors,
          including Google, use cookies to serve ads based on a visitor’s prior visits to
          this website or other websites across the internet.
        </p>
        <p>
          Google’s use of advertising cookies enables it and its partners to serve
          personalized ads to visitors. You may opt out of personalized advertising at any
          time by visiting{' '}
          <a
            href="https://adssettings.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#059669] hover:underline"
          >
            Google Ads Settings (https://adssettings.google.com)
          </a>{' '}
          or by reviewing industry opt-out controls at{' '}
          <a
            href="https://www.aboutads.info"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#059669] hover:underline"
          >
            www.aboutads.info
          </a>
          .
        </p>

        <h2 className="text-base font-bold text-[#0F172A]">
          3. Standard Cloudflare Server Logs &amp; Security
        </h2>
        <p>
          Our static assets and pages are delivered via Cloudflare. As part of standard
          internet infrastructure operations, Cloudflare server logs may temporarily record
          basic HTTP request metadata—such as IP addresses, request timestamps, browser
          user-agent strings, and requested URLs—strictly for DDoS mitigation, traffic
          routing, abuse prevention, and operational security. We enforce strict
          Content-Security-Policy (CSP) and X-Frame-Options headers across all routes.
        </p>

        <h2 className="text-base font-bold text-[#0F172A]">4. Contact</h2>
        <p>
          If you have any questions regarding this Privacy Policy, please contact us at{' '}
          <a
            href="mailto:contact@finance-calcultor.bond"
            className="font-semibold text-[#059669] hover:underline"
          >
            contact@finance-calcultor.bond
          </a>{' '}
          or visit our{' '}
          <Link to="/contact" className="font-semibold text-[#059669] hover:underline">
            Contact Us
          </Link>{' '}
          page.
        </p>
      </div>
    </article>
  );
}
