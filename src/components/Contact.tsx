import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { AlertCircle, CheckCircle2, Loader2, Mail, Send } from 'lucide-react';
import { SOCIAL_LINKS } from '../data/portfolioData';

interface FormValues {
  firstName: string;
  lastName: string;
  email: string;
  message: string;
}

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
// Web3Forms access keys are designed to be public, so this can ship in the client bundle.
// VITE_WEB3FORMS_ACCESS_KEY overrides the default key (which delivers to Janindu's inbox).
const DEFAULT_WEB3FORMS_ACCESS_KEY = 'f6fc9407-460d-46e8-a1e5-1d12c4b0ae6f';
const WEB3FORMS_ACCESS_KEY =
  (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined) || DEFAULT_WEB3FORMS_ACCESS_KEY;

interface FormErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  message?: string;
}

export function Contact() {
  const [values, setValues] = useState<FormValues>({
    firstName: '',
    lastName: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [submitError, setSubmitError] = useState('');
  const [botcheck, setBotcheck] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!values.firstName.trim()) next.firstName = 'First name is required';
    if (!values.lastName.trim()) next.lastName = 'Last name is required';
    if (!values.email.trim()) {
      next.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = 'Enter a valid email address';
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      next.message = 'Please enter at least 10 characters';
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitError('');

    if (!WEB3FORMS_ACCESS_KEY) {
      setStatus('error');
      setSubmitError('The contact form is not set up yet. Please email me directly instead.');
      return;
    }

    setStatus('loading');
    const name = `${values.firstName.trim()} ${values.lastName.trim()}`;

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New portfolio message from ${name}`,
          from_name: 'Janindu Sahan Portfolio',
          name,
          email: values.email.trim(),
          replyto: values.email.trim(),
          message: values.message.trim(),
          botcheck,
        }),
      });
      const result = (await response.json().catch(() => null)) as
        | { success?: boolean; message?: string }
        | null;

      if (!response.ok || !result?.success) {
        throw new Error(result?.message || `Request failed with status ${response.status}`);
      }

      setStatus('success');
      setValues({ firstName: '', lastName: '', email: '', message: '' });
      window.setTimeout(() => setStatus('idle'), 6000);
    } catch (error) {
      console.error('Contact form submission failed:', error);
      setStatus('error');
      setSubmitError('Sorry, your message could not be sent. Please try again or email me directly.');
    }
  };

  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="xmas-see-through py-24 md:py-32 px-6 max-w-4xl mx-auto w-full z-10 bg-white dark:bg-zinc-950 transition-colors duration-300"
    >
      <div className="text-center mb-16 md:mb-20">
        <h2 className="text-4xl md:text-7xl font-black tracking-wide leading-none text-black dark:text-white [word-spacing:0.15em]">
          Let&apos;s <span className="text-accent dark:text-accent-light">Talk.</span>
        </h2>
        <p className="text-gray-500 dark:text-zinc-400 max-w-xl mx-auto mt-6 text-lg font-light">
          Interested in collaborating or have a proposition? Feel free to reach out.
        </p>
        <div className="w-16 h-1 bg-accent rounded-full mx-auto mt-6" />
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-8 minimal-card rounded-[2rem] p-8 md:p-14 bg-white dark:bg-dark-surface border border-gray-100 dark:border-border-gray shadow-xl shadow-gray-200/40 dark:shadow-black/40"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
          <div className="space-y-2.5">
            <div className="flex justify-between items-center">
              <label
                htmlFor="firstName"
                className="text-xs font-bold uppercase tracking-widest text-gray-500 dark:text-zinc-400"
              >
                First Name
              </label>
              {errors.firstName && (
                <span className="text-xs font-medium text-red-600 dark:text-red-400">
                  {errors.firstName}
                </span>
              )}
            </div>
            <input
              id="firstName"
              type="text"
              value={values.firstName}
              onChange={(e) => setValues((prev) => ({ ...prev, firstName: e.target.value }))}
              placeholder="Janindu"
              className="w-full px-4 py-3.5 rounded-xl bg-gray-50 dark:bg-dark-surface border border-gray-200 dark:border-border-gray text-gray-900 dark:text-zinc-100 placeholder:text-gray-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-accent focus:bg-white dark:focus:bg-dark-surface transition-colors"
            />
          </div>

          <div className="space-y-2.5">
            <div className="flex justify-between items-center">
              <label
                htmlFor="lastName"
                className="text-xs font-bold uppercase tracking-widest text-gray-500 dark:text-zinc-400"
              >
                Last Name
              </label>
              {errors.lastName && (
                <span className="text-xs font-medium text-red-600 dark:text-red-400">
                  {errors.lastName}
                </span>
              )}
            </div>
            <input
              id="lastName"
              type="text"
              value={values.lastName}
              onChange={(e) => setValues((prev) => ({ ...prev, lastName: e.target.value }))}
              placeholder="Sahan"
              className="w-full px-4 py-3.5 rounded-xl bg-gray-50 dark:bg-dark-surface border border-gray-200 dark:border-border-gray text-gray-900 dark:text-zinc-100 placeholder:text-gray-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-accent focus:bg-white dark:focus:bg-dark-surface transition-colors"
            />
          </div>
        </div>

        <div className="space-y-2.5">
          <div className="flex justify-between items-center">
            <label
              htmlFor="email"
              className="text-xs font-bold uppercase tracking-widest text-gray-500 dark:text-zinc-400"
            >
              Email Address
            </label>
            {errors.email && (
              <span className="text-xs font-medium text-red-600 dark:text-red-400">
                {errors.email}
              </span>
            )}
          </div>
          <input
            id="email"
            type="email"
            value={values.email}
            onChange={(e) => setValues((prev) => ({ ...prev, email: e.target.value }))}
            placeholder="you@example.com"
            className="w-full px-4 py-3.5 rounded-xl bg-gray-50 dark:bg-dark-surface border border-gray-200 dark:border-border-gray text-gray-900 dark:text-zinc-100 placeholder:text-gray-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-accent focus:bg-white dark:focus:bg-dark-surface transition-colors"
          />
        </div>

        <div className="space-y-2.5">
          <div className="flex justify-between items-center">
            <label
              htmlFor="message"
              className="text-xs font-bold uppercase tracking-widest text-gray-500 dark:text-zinc-400"
            >
              Project / Inquiry Details
            </label>
            {errors.message && (
              <span className="text-xs font-medium text-red-600 dark:text-red-400">
                {errors.message}
              </span>
            )}
          </div>
          <textarea
            id="message"
            rows={5}
            value={values.message}
            onChange={(e) => setValues((prev) => ({ ...prev, message: e.target.value }))}
            placeholder="Tell me about your project, goals, or timeline..."
            className="w-full px-4 py-3.5 rounded-xl bg-gray-50 dark:bg-dark-surface border border-gray-200 dark:border-border-gray text-gray-900 dark:text-zinc-100 placeholder:text-gray-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-accent focus:bg-white dark:focus:bg-dark-surface transition-colors resize-none"
          />
        </div>

        <input
          type="checkbox"
          name="botcheck"
          checked={botcheck}
          onChange={(e) => setBotcheck(e.target.checked)}
          className="hidden"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />

        {status === 'success' && (
          <div
            role="status"
            className="flex items-center gap-3 p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 text-sm font-medium">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>
              Message sent! Thanks for reaching out. I&apos;ll get back to you soon.
            </span>
          </div>
        )}

        {status === 'error' && (
          <div
            role="alert"
            className="flex items-center gap-3 p-4 rounded-2xl bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800 text-red-800 dark:text-red-200 text-sm font-medium"
          >
            <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0" />
            <span>
              {submitError}{' '}
              <a href={`mailto:${SOCIAL_LINKS.email}`} className="underline">
                {SOCIAL_LINKS.email}
              </a>
            </span>
          </div>
        )}

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
          <a
            href={`mailto:${SOCIAL_LINKS.email}`}
            className="inline-flex items-center gap-2 text-sm text-gray-500 dark:text-zinc-400 hover:text-accent-hover dark:hover:text-accent-light transition-colors"
          >
            <Mail size={16} />
            <span>{SOCIAL_LINKS.email}</span>
          </a>

          <button
            type="submit"
            disabled={status === 'loading'}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-black dark:bg-white text-white dark:text-black font-bold text-sm tracking-wide flex items-center justify-center gap-2.5 hover:bg-accent-hover dark:hover:bg-accent-hover dark:hover:text-white transition-colors disabled:opacity-60 cursor-pointer"
          >
            {status === 'loading' ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <Send size={16} />
                Send Message
              </>
            )}
          </button>
        </div>
      </form>
    </motion.section>
  );
}
