import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    if (!isValid) {
      setError('Please enter a valid email address.');
      return;
    }
    setError(null);
    setSubscribedEmail(trimmed);
    setEmail('');
  };

  return (
    <section className="relative border-t border-[#D6AE70]/15 bg-[#382116]/30 py-20 sm:py-28">
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center sm:px-10">
        <p className="mb-4 font-sans text-xs font-medium tracking-[0.26em] uppercase text-[#D6AE70]">
          The Chai Journal
        </p>
        <h2 className="font-serif text-4xl leading-[1.06] font-medium text-[#F5EBDD] sm:text-5xl">
          A LITTLE WARMTH IN YOUR INBOX.
        </h2>
        <p className="mx-auto mt-5 max-w-xl font-sans text-sm leading-relaxed text-[#F5EBDD]/80 sm:text-base">
          Seasonal second-flush harvest releases, stovetop brewing dispatches, and private tasting invitations.
        </p>

        {subscribedEmail ? (
          <div className="mx-auto mt-8 flex max-w-lg items-center justify-center gap-3 border border-[#D6AE70]/40 bg-[#21140F] px-6 py-4 text-left">
            <Check className="h-4 w-4 shrink-0 text-[#D6AE70]" aria-hidden="true" />
            <p className="font-sans text-xs leading-relaxed text-[#F5EBDD]">
              Thank you—<span className="text-[#D6AE70]">{subscribedEmail}</span> is confirmed locally in this preview. Connect your Shopify or Klaviyo endpoint to store live subscriptions.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mx-auto mt-9 max-w-lg">
            <div className="flex flex-col gap-3 sm:flex-row">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="Enter your email address"
                className="min-h-[48px] flex-1 border border-[#D6AE70]/30 bg-[#090807] px-4 py-3 font-sans text-sm text-[#F5EBDD] placeholder:text-[#F5EBDD]/45 focus:border-[#D6AE70] focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#D6AE70] px-7 py-3 font-sans text-xs font-semibold tracking-[0.18em] uppercase text-[#090807] transition-colors hover:bg-[#F5EBDD] whitespace-nowrap shrink-0"
              >
                <span>Join Journal</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            {error && (
              <p role="alert" className="mt-2.5 text-left font-sans text-xs text-[#D6AE70]">
                {error}
              </p>
            )}
          </form>
        )}
      </div>
    </section>
  );
}
