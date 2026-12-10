import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AdSlot } from './AdSlot';

export interface FormulaVariable {
  symbol: string;
  meaning: string;
}

export interface EditorialSection {
  heading: string;
  paragraphs: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface EditorialGuideData {
  title: string;
  whatItDoes: string;
  formulaLabel: string;
  formulaExpression: string;
  formulaVariables: FormulaVariable[];
  exampleTitle: string;
  exampleSteps: string[];
  sections: EditorialSection[];
  faqs: FaqItem[];
}

interface EditorialGuideProps {
  guide: EditorialGuideData;
}

export function EditorialGuide({ guide }: EditorialGuideProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <section className="mt-10 border-t border-[#E2E8F0] pt-8">
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Main Editorial Educational Guide */}
        <article className="space-y-6 lg:col-span-8">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#059669]">
              Educational Guide &amp; Methodology
            </span>
            <h2 className="mt-1 text-xl font-bold tracking-tight text-[#0F172A] sm:text-2xl">
              {guide.title}
            </h2>
          </div>

          {/* (a) What This Calculator Does */}
          <div className="rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] p-6">
            <h3 className="text-base font-bold text-[#0F172A] sm:text-lg">
              What This Calculator Does
            </h3>
            <p className="mt-2.5 text-sm leading-7 text-[#475569] sm:text-[15px]">
              {guide.whatItDoes}
            </p>
          </div>

          {/* (b) Mathematical Formula & Variable Definitions */}
          <div className="rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] p-6">
            <h3 className="text-base font-bold text-[#0F172A] sm:text-lg">
              {guide.formulaLabel}
            </h3>
            <p className="tabular-nums mt-3 rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 font-mono text-sm font-semibold text-[#0F172A]">
              {guide.formulaExpression}
            </p>
            <dl className="mt-4 space-y-2 text-sm text-[#475569]">
              {guide.formulaVariables.map((item) => (
                <div key={item.symbol} className="flex flex-col gap-0.5 sm:flex-row sm:gap-2">
                  <dt className="shrink-0 font-mono text-xs font-bold text-[#0F172A] sm:min-w-[84px] sm:pt-0.5">
                    {item.symbol} =
                  </dt>
                  <dd className="leading-relaxed">{item.meaning}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* (c) Step-by-Step Numerical Example */}
          <div className="rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] p-6">
            <h3 className="text-base font-bold text-[#0F172A] sm:text-lg">
              {guide.exampleTitle}
            </h3>
            <ol className="mt-3 list-decimal space-y-2.5 pl-5 text-sm leading-6 text-[#475569] sm:text-[15px]">
              {guide.exampleSteps.map((step, idx) => (
                <li key={idx} className="tabular-nums">
                  {step}
                </li>
              ))}
            </ol>
          </div>

          {/* Tax & Practical Planning Notes */}
          <div className="space-y-6 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] p-6">
            {guide.sections.map((section) => (
              <div key={section.heading} className="space-y-2.5">
                <h3 className="text-base font-bold text-[#0F172A] sm:text-lg">
                  {section.heading}
                </h3>
                {section.paragraphs.map((para, idx) => (
                  <p
                    key={idx}
                    className="text-sm leading-7 text-[#475569] sm:text-[15px]"
                  >
                    {para}
                  </p>
                ))}
              </div>
            ))}
          </div>

          {/* (d) Accordion FAQ Section */}
          <div className="rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] p-6">
            <h3 className="text-lg font-bold text-[#0F172A]">
              Frequently Asked Questions
            </h3>
            <div className="mt-4 divide-y divide-[#E2E8F0]">
              {guide.faqs.map((faq, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <div key={faq.question} className="py-3.5 first:pt-1 last:pb-1">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 text-left text-sm font-semibold text-[#0F172A] hover:text-[#059669] sm:text-[15px]"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#475569] transition-transform ${
                          isOpen ? 'rotate-180 text-[#059669]' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </article>

        {/* Sticky Sidebar with 300x250 CLS-Safe Ad Slot */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="lg:sticky lg:top-24 space-y-6">
            <div className="flex justify-center lg:justify-start">
              <AdSlot variant="rectangle" />
            </div>

            <div className="rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] p-5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0F172A]">
                Editorial Standards
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#475569]">
                All figures on Finance Calculator (finance-calcultor.bond) are computed
                strictly client-side in your browser using standard Indian banking and
                statutory conventions. Government rates (such as PPF 7.1% p.a. and
                Gratuity ₹20 Lakh exemption) reflect Indian FY 2025–26 / 2026–27 rules.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
