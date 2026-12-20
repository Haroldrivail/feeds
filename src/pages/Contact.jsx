import { useId, useState } from 'react';
import { CheckCircle2, Mail, MapPin, Send } from 'lucide-react';

export default function Contact() {
  const nameId = useId();
  const emailId = useId();
  const messageId = useId();

  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm({ name: '', email: '', message: '' });
    setSubmitted(false);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 md:py-12 lg:px-8">
      <section className="pb-6">
        <p className="font-serif text-sm italic text-accent">Correspondence</p>
        <h1 className="mt-1 font-serif text-3xl font-bold leading-tight text-ink sm:text-5xl">
          Contact the Desk
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
          Have a tip, source correction, partnership inquiry, or technical feedback? Send a note directly to our editorial team.
        </p>
      </section>

      <div className="print-double-rule" aria-hidden="true" />

      <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-0 md:divide-x md:divide-rule">
        <div className="md:col-span-7 md:pr-8">
          {submitted ? (
            <div
              role="status"
              aria-live="polite"
              className="border-l-2 border-rule-strong bg-subtle p-6"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                  aria-hidden="true"
                />
                <div>
                  <h2 className="font-serif text-xl font-bold text-ink">
                    Dispatch received
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                    Thank you, {form.name || 'reader'}. Our editorial desk has logged your note and will reply via email.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-4 inline-flex min-h-10 items-center rounded-none border border-rule-control bg-paper px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-rule-strong hover:bg-surface"
                  >
                    Send another message
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div>
                <label htmlFor={nameId} className="block font-serif text-sm italic text-ink">
                  Full name
                </label>
                <input
                  type="text"
                  id={nameId}
                  name="name"
                  autoComplete="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Alex Mercer"
                  className="mt-1.5 min-h-11 w-full rounded-none border border-rule-control bg-surface px-3.5 py-2 text-base text-ink placeholder-ink-muted hover:border-rule-strong sm:text-sm"
                />
              </div>

              <div>
                <label htmlFor={emailId} className="block font-serif text-sm italic text-ink">
                  Email address
                </label>
                <input
                  type="email"
                  id={emailId}
                  name="email"
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="alex@publication.example"
                  className="mt-1.5 min-h-11 w-full rounded-none border border-rule-control bg-surface px-3.5 py-2 text-base text-ink placeholder-ink-muted hover:border-rule-strong sm:text-sm"
                />
              </div>

              <div>
                <label htmlFor={messageId} className="block font-serif text-sm italic text-ink">
                  Message
                </label>
                <textarea
                  id={messageId}
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Write your inquiry or source correction..."
                  className="mt-1.5 min-h-[8rem] w-full rounded-none border border-rule-control bg-surface px-3.5 py-2.5 text-base text-ink placeholder-ink-muted hover:border-rule-strong sm:text-sm"
                />
              </div>

              <button
                type="submit"
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-none bg-accent px-5 py-2.5 text-sm font-semibold text-on-accent transition-colors duration-150 hover:bg-accent-hover sm:w-auto"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Send Message</span>
              </button>
            </form>
          )}
        </div>

        <aside className="space-y-6 border-t border-rule pt-6 md:col-span-5 md:border-t-0 md:pl-8 md:pt-0">
          <div>
            <h2 className="border-b-2 border-rule-strong pb-1.5 font-serif text-base italic font-semibold text-ink">
              Press &amp; Corrections
            </h2>
            <p className="mt-3 flex items-center gap-2 text-sm text-ink wrap-anywhere">
              <Mail className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <span className="font-serif italic text-base">desk@newsfeeds.example</span>
            </p>
          </div>

          <div className="border-t border-rule pt-5">
            <h2 className="font-serif text-base italic font-semibold text-ink">
              Newsroom Bureau
            </h2>
            <p className="mt-2.5 flex items-start gap-2 text-sm leading-relaxed text-ink-secondary">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <span>Rue de la Presse, Quartier Éditorial</span>
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
