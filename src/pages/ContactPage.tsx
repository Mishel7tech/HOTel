import React, { useState } from 'react';
import { Check } from 'lucide-react';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Private Gifting & Bespoke Tins');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || !message.trim()) {
      setError('Please complete your name, a valid email, and your inquiry message.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#090807] pt-28 pb-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="mb-4 font-sans text-xs font-medium tracking-[0.26em] uppercase text-[#D6AE70]">
              Atelier &amp; Hospitality
            </p>
            <h1 className="font-serif text-4xl leading-[1.06] font-medium text-[#F5EBDD] sm:text-5xl">
              Speak with the CHAI house.
            </h1>
            <p className="mt-5 font-sans text-sm leading-relaxed text-[#F5EBDD]/75 sm:text-base">
              Whether curating tea service for a boutique hotel, sourcing seasonal Assam gifts, or asking about stovetop brewing ratios, we welcome your note.
            </p>

            <dl className="mt-10 space-y-6 border-t border-[#D6AE70]/20 pt-8 text-sm">
              <div>
                <dt className="font-sans text-xs tracking-[0.18em] uppercase text-[#D6AE70]">
                  Tasting Atelier (Demo Address)
                </dt>
                <dd className="mt-1 font-sans text-[#F5EBDD]/85">
                  14 Kala Ghoda Courtyard, Fort, Mumbai · Sample Preview Location
                </dd>
              </div>
              <div>
                <dt className="font-sans text-xs tracking-[0.18em] uppercase text-[#D6AE70]">
                  Hospitality Desk
                </dt>
                <dd className="mt-1 font-sans text-[#F5EBDD]/85">
                  atelier@chai-house.demo
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-7">
            <div className="border border-[#D6AE70]/20 bg-[#21140F]/65 p-6 sm:p-10">
              {submitted ? (
                <div className="flex items-start gap-3 border border-[#D6AE70]/35 bg-[#090807]/60 p-6">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#D6AE70]" aria-hidden="true" />
                  <div>
                    <h2 className="font-serif text-2xl text-[#F5EBDD]">
                      Inquiry recorded locally
                    </h2>
                    <p className="mt-2 font-sans text-sm leading-relaxed text-[#F5EBDD]/75">
                      Thank you, {name}. This demonstration storefront validates and previews form submission locally without sending external email.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setEmail('');
                        setMessage('');
                      }}
                      className="mt-6 border border-[#D6AE70]/40 px-5 py-2 font-sans text-xs tracking-[0.16em] uppercase text-[#D6AE70] hover:bg-[#D6AE70] hover:text-[#090807]"
                    >
                      Send Another Note
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-2 block font-sans text-xs tracking-[0.16em] uppercase text-[#D6AE70]"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="min-h-[46px] w-full border border-[#D6AE70]/25 bg-[#090807] px-4 py-2.5 font-sans text-sm text-[#F5EBDD] placeholder:text-[#F5EBDD]/40 focus:border-[#D6AE70] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-2 block font-sans text-xs tracking-[0.16em] uppercase text-[#D6AE70]"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="min-h-[46px] w-full border border-[#D6AE70]/25 bg-[#090807] px-4 py-2.5 font-sans text-sm text-[#F5EBDD] placeholder:text-[#F5EBDD]/40 focus:border-[#D6AE70] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="mb-2 block font-sans text-xs tracking-[0.16em] uppercase text-[#D6AE70]"
                    >
                      Inquiry Topic
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="min-h-[46px] w-full border border-[#D6AE70]/25 bg-[#090807] px-4 py-2.5 font-sans text-sm text-[#F5EBDD] focus:border-[#D6AE70] focus:outline-none"
                    >
                      <option>Private Gifting &amp; Bespoke Tins</option>
                      <option>Hospitality &amp; Restaurant Tea Program</option>
                      <option>Blend &amp; Brewing Guidance</option>
                      <option>Press &amp; Editorial</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-2 block font-sans text-xs tracking-[0.16em] uppercase text-[#D6AE70]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="How may we assist you?"
                      className="w-full border border-[#D6AE70]/25 bg-[#090807] px-4 py-3 font-sans text-sm text-[#F5EBDD] placeholder:text-[#F5EBDD]/40 focus:border-[#D6AE70] focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="font-sans text-xs text-[#D6AE70]">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="min-h-[48px] w-full bg-[#D6AE70] px-7 py-3 font-sans text-xs font-semibold tracking-[0.18em] uppercase text-[#090807] transition-colors hover:bg-[#F5EBDD] sm:w-auto"
                  >
                    Submit Inquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
