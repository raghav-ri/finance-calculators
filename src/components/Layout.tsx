import { useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { AdSlot } from './AdSlot';

interface LayoutProps {
  children: ReactNode;
}

const CALCULATOR_LINKS = [
  { to: '/step-up-sip', label: 'Step-Up SIP', aliases: ['/'] },
  { to: '/home-loan-emi', label: 'Home Loan EMI', aliases: [] },
  { to: '/ppf', label: 'PPF', aliases: [] },
  { to: '/gratuity', label: 'Gratuity', aliases: [] },
];

const LEGAL_LINKS = [
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact Us' },
  { to: '/privacy-policy', label: 'Privacy Policy' },
  { to: '/disclaimer', label: 'Disclaimer' },
];

export function Layout({ children }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F172A]">
      {/* Minimal sticky header */}
      <header className="sticky top-0 z-40 border-b border-[#E2E8F0] bg-[#FFFFFF]">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link
            to="/"
            className="flex items-center gap-2.5 text-[#0F172A] focus:outline-none"
            onClick={() => setMobileMenuOpen(false)}
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 32 32"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <rect width="32" height="32" rx="6" fill="#0F172A" />
              <path
                d="M10 9H22M10 13.5H22M15.5 9C18 9 19.5 10.5 19.5 13C19.5 15.5 17.5 17 14.5 17H11.5L19.5 24"
                stroke="#FFFFFF"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="24" cy="23" r="3" fill="#059669" />
            </svg>
            <div className="flex flex-col gap-0.5 leading-tight">
              <span className="text-[17px] font-bold tracking-tight text-[#0F172A]">
                RupeeLedger
              </span>
              <span className="text-[10px] font-medium tracking-wide text-[#475569]">
                INDIAN FINANCE TOOLS
              </span>
            </div>
          </Link>

          {/* Desktop navigation */}
          <nav aria-label="Calculators" className="hidden items-center gap-1 md:flex">
            {CALCULATOR_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => {
                  const active = isActive || item.aliases.includes(pathname);
                  return `rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                    active
                      ? 'bg-[#059669]/10 text-[#059669] font-semibold'
                      : 'text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A]'
                  }`;
                }}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-md border border-[#E2E8F0] p-2 text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A] md:hidden"
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile navigation drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-[#E2E8F0] bg-[#FFFFFF] px-4 py-3 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {CALCULATOR_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `rounded-md px-3 py-2.5 text-sm font-medium ${
                      isActive
                        ? 'bg-[#059669]/10 text-[#059669] font-semibold'
                        : 'text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </nav>
        )}
      </header>

      {/* CLS-safe Leaderboard Ad Slot below header */}
      <AdSlot variant="leaderboard" />

      {/* Main Content */}
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        {children}
      </main>

      {/* Editorial Footer */}
      <footer className="mt-12 border-t border-[#E2E8F0] bg-[#FFFFFF]">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <span className="text-base font-bold tracking-tight text-[#0F172A]">
                RupeeLedger
              </span>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#475569]">
                Transparent, client-side Indian personal finance calculators built for
                accurate wealth, loan, and retirement planning in Rupees, Lakhs, and Crores.
              </p>
            </div>

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[#0F172A]">
                Calculators
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-[#475569]">
                {CALCULATOR_LINKS.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="transition-colors hover:text-[#059669]"
                    >
                      {link.label} Calculator
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[#0F172A]">
                Trust &amp; Legal
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-[#475569]">
                {LEGAL_LINKS.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="transition-colors hover:text-[#059669]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-[#E2E8F0] pt-6 text-xs text-[#64748B] sm:flex-row sm:items-center">
            <p>
              © {new Date().getFullYear()} Finance Calculator (finance-calcultor.bond) •
              RupeeLedger. Calculations run locally in your browser for educational purposes only.
            </p>
            <p className="tabular-nums">Indian Numbering Standard (en-IN)</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
