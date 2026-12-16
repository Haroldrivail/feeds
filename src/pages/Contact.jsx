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
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 md:py-14">
      <header className="border-b border-rule pb-8">
        <h1 className="font-serif text-3xl font-bold text-ink sm:text-5xl">
          Contact the Desk
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
          Have a tip, source correction, partnership inquiry, or technical feedback? Send a note directly to our editorial team.
        </p>
      </header>

      <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-12">
        <div className="md:col-span-7">
          {submitted ? (
            <div
              role="status"
              aria-live="polite"
              className="rounded-md border border-emerald-600/40 bg-emerald-500/10 p-6"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400"
                  aria-hidden="true"
                />
                <div>
                  <h2 className="font-serif text-xl font-bold text-ink">
                    Dispatch received
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                    Thank you, {form.name || 'reader'}. Our editorial desk has logged your note and will reply via email.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-4 inline-flex min-h-10 items-center rounded-md border border-rule-control bg-surface px-4 py-2 text-sm font-medium text-ink transition hover:bg-subtle"
                  >
                    Send another message
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div>
                <label htmlFor={nameId} className="block text-sm font-medium text-ink">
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
                  className="mt-1.5 min-h-11 w-full rounded-md border border-rule-control bg-surface px-3.5 py-2 text-base text-ink placeholder-ink-muted sm:text-sm"
                />
              </div>

              <div>
                <label htmlFor={emailId} className="block text-sm font-medium text-ink">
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
                  className="mt-1.5 min-h-11 w-full rounded-md border border-rule-control bg-surface px-3.5 py-2 text-base text-ink placeholder-ink-muted sm:text-sm"
                />
              </div>

              <div>
                <label htmlFor={messageId} className="block text-sm font-medium text-ink">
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
                  className="mt-1.5 min-h-[8rem] w-full rounded-md border border-rule-control bg-surface px-3.5 py-2.5 text-base text-ink placeholder-ink-muted sm:text-sm"
                />
              </div>

              <button
                type="submit"
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-on-accent transition-[transform,background-color] duration-150 ease-[var(--ease-out)] hover:bg-accent-hover active:scale-[0.99] sm:w-auto"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Send Message</span>
              </button>
            </form>
          )}
        </div>

        <aside className="space-y-6 rounded-md border border-rule bg-surface p-6 md:col-span-5">
          <div>
            <h2 className="font-mono text-xs font-medium uppercase tracking-wider text-ink-muted">
              Press &amp; Corrections
            </h2>
            <p className="mt-2.5 flex items-center gap-2 text-sm text-ink">
              <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
              <span className="font-mono">desk@newsfeeds.example</span>
            </p>
          </div>

          <div className="border-t border-rule pt-5">
            <h2 className="font-mono text-xs font-medium uppercase tracking-wider text-ink-muted">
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
