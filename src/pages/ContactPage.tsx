import { useEffect, useState, type FormEvent } from 'react';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.title = 'Contact Us — RupeeLedger';
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <article className="mx-auto max-w-3xl space-y-6 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] p-6 sm:p-8">
      <div className="border-b border-[#E2E8F0] pb-4">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#059669]">
          Get in Touch
        </span>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
          Contact RupeeLedger
        </h1>
        <p className="mt-1 text-sm text-[#475569]">
          Have feedback on a formula, tax update, or feature suggestion? Reach out below.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[#0F172A]">
            Editorial &amp; Support Email
          </h2>
          <p className="mt-1.5 text-sm font-medium text-[#059669]">
            editorial@rupeeledger.in
          </p>
          <p className="mt-1 text-xs text-[#475569]">
            Typical response time: 1–2 business days (IST).
          </p>
        </div>

        <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[#0F172A]">
            Location
          </h2>
          <p className="mt-1.5 text-sm font-medium text-[#0F172A]">
            Bengaluru, Karnataka, India
          </p>
          <p className="mt-1 text-xs text-[#475569]">
            Built for Indian personal finance standards.
          </p>
        </div>
      </div>

      {submitted ? (
        <div className="rounded-lg border border-[#059669]/40 bg-[#059669]/[0.05] p-5">
          <h2 className="text-base font-bold text-[#059669]">
            Message Prepared
          </h2>
          <p className="mt-1 text-sm text-[#475569]">
            Thank you, {name.trim()}. Because RupeeLedger operates without a backend server
            to protect your privacy, please send urgent inquiries directly to{' '}
            <span className="font-semibold text-[#0F172A]">editorial@rupeeledger.in</span>.
          </p>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setName('');
              setEmail('');
              setMessage('');
            }}
            className="mt-4 rounded-md border border-[#E2E8F0] bg-[#FFFFFF] px-3 py-1.5 text-xs font-semibold text-[#0F172A] hover:bg-[#F8FAFC]"
          >
            Send Another Note
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="contact-name" className="block text-sm font-medium text-[#0F172A]">
              Full Name
            </label>
            <input
              id="contact-name"
              type="text"
              required
              maxLength={100}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Aarav Sharma"
              className="mt-1.5 w-full rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] focus:border-[#059669] focus:bg-[#FFFFFF] focus:outline-none focus:ring-1 focus:ring-[#059669]"
            />
          </div>

          <div>
            <label htmlFor="contact-email" className="block text-sm font-medium text-[#0F172A]">
              Email Address
            </label>
            <input
              id="contact-email"
              type="email"
              required
              maxLength={120}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="aarav@example.in"
              className="mt-1.5 w-full rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] focus:border-[#059669] focus:bg-[#FFFFFF] focus:outline-none focus:ring-1 focus:ring-[#059669]"
            />
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-sm font-medium text-[#0F172A]">
              Message
            </label>
            <textarea
              id="contact-message"
              required
              rows={4}
              maxLength={1000}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share feedback on a calculator formula or suggest an improvement..."
              className="mt-1.5 w-full rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] focus:border-[#059669] focus:bg-[#FFFFFF] focus:outline-none focus:ring-1 focus:ring-[#059669]"
            />
          </div>

          <button
            type="submit"
            className="rounded-md bg-[#059669] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#047857]"
          >
            Submit Feedback
          </button>
        </form>
      )}
    </article>
  );
}
