import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AdSlot } from './AdSlot';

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
  formulaLabel: string;
  formulaExpression: string;
  formulaNotes: string;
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
        {/* Main Editorial Article (~500+ words) */}
        <article className="space-y-6 lg:col-span-8">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#059669]">
              Methodology &amp; Tax Guide
            </span>
            <h2 className="mt-1 text-xl font-bold tracking-tight text-[#0F172A] sm:text-2xl">
              {guide.title}
            </h2>
          </div>

          {/* Formula Reference Card */}
          <div className="rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
              {guide.formulaLabel}
            </p>
            <p className="tabular-nums mt-2 rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 font-mono text-sm font-semibold text-[#0F172A]">
              {guide.formulaExpression}
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
              {guide.formulaNotes}
            </p>
          </div>

          {/* Editorial Sections */}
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

          {/* Accordion FAQ Section */}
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
                All figures on RupeeLedger are computed strictly client-side in your
                browser using standard Indian banking and statutory conventions. Tax
                slabs and government rates (such as PPF 7.1% p.a. and Gratuity ₹20 Lakh
                exemption) are kept updated for Indian FY 2025–26 / 2026–27 planning.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
