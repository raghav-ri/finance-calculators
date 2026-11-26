import { useEffect } from 'react';

export function PrivacyPolicyPage() {
  useEffect(() => {
    document.title = 'Privacy Policy — RupeeLedger';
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
        <p className="mt-1 text-xs text-[#64748B]">Last Updated: November 2026</p>
      </div>

      <div className="space-y-4 text-sm leading-7 text-[#475569] sm:text-[15px]">
        <h2 className="text-base font-bold text-[#0F172A]">
          1. Client-Side Financial Calculations
        </h2>
        <p>
          RupeeLedger does not require user accounts, logins, or databases. All values you
          enter into our Step-Up SIP, Home Loan EMI, PPF, and Gratuity calculators—such as
          salary, loan principal, or monthly investments—are processed exclusively inside
          your web browser and are never transmitted to or stored on our servers.
        </p>

        <h2 className="text-base font-bold text-[#0F172A]">
          2. Cookies &amp; Google AdSense Advertising
        </h2>
        <p>
          RupeeLedger may display advertisements served by Google AdSense and third-party
          vendors. Third-party vendors, including Google, use cookies to serve ads based on
          a user’s prior visits to this website or other websites on the internet.
        </p>
        <p>
          Google’s use of advertising cookies enables it and its partners to serve ads to
          you based on your visit to RupeeLedger and/or other sites. You may opt out of
          personalized advertising by visiting Google Ads Settings (adssettings.google.com)
          or via www.aboutads.info.
        </p>

        <h2 className="text-base font-bold text-[#0F172A]">
          3. Server Logs &amp; Security
        </h2>
        <p>
          Standard static hosting infrastructure may temporarily process anonymized IP
          addresses and HTTP request metadata for security, DDoS mitigation, and
          performance monitoring. We enforce strict Content-Security-Policy (CSP) and
          X-Frame-Options headers to protect visitors from cross-site scripting and
          clickjacking.
        </p>

        <h2 className="text-base font-bold text-[#0F172A]">4. Contact</h2>
        <p>
          If you have privacy questions, please contact us at{' '}
          <span className="font-semibold text-[#0F172A]">editorial@rupeeledger.in</span>.
        </p>
      </div>
    </article>
  );
}
