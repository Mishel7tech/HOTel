import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { AlertTriangle, Check, CheckCircle2, Copy, Loader2, MessageSquare, Phone } from 'lucide-react';
import { restaurantConfig } from '../config/restaurantConfig';
import { SectionHeading } from './SectionHeading';

const reservationSchema = z.object({
  customerName: z
    .string()
    .trim()
    .min(2, 'Please enter the primary guest name (at least 2 characters).')
    .max(80, 'Name must be 80 characters or fewer.'),
  mobileNumber: z
    .string()
    .trim()
    .regex(/^[+\d\s()-]{8,18}$/, 'Please enter a valid mobile number (8–18 digits).'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address.'),
  date: z
    .string()
    .min(1, 'Please select your preferred dining date.')
    .refine((val) => {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const selected = new Date(val + 'T00:00:00');
      return !Number.isNaN(selected.getTime()) && selected >= today;
    }, 'Please choose today or a future date.'),
  time: z.string().min(1, 'Please select a preferred seating time.'),
  guests: z
    .number({ error: 'Please enter the number of guests.' })
    .int()
    .min(1, 'Minimum party size is 1 guest.')
    .max(
      restaurantConfig.reservation.maxPartySize,
      `For parties over ${restaurantConfig.reservation.maxPartySize} guests, please contact us directly.`
    ),
  specialRequests: z
    .string()
    .max(400, 'Special requests must be 400 characters or fewer.')
    .optional(),
});

type ReservationFormValues = z.infer<typeof reservationSchema>;

type SubmissionState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'submitted_live'; summary: string }
  | { status: 'backend_unconfigured'; summary: string; whatsappText: string }
  | { status: 'error'; message: string };

export function ReservationSection() {
  const [submission, setSubmission] = useState<SubmissionState>({ status: 'idle' });
  const [copied, setCopied] = useState(false);

  const todayIso = new Date().toISOString().split('T')[0];

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ReservationFormValues>({
    resolver: zodResolver(reservationSchema),
    defaultValues: {
      customerName: '',
      mobileNumber: '',
      email: '',
      date: todayIso,
      time: restaurantConfig.reservation.timeSlots[4] ?? '07:45 PM',
      guests: 2,
      specialRequests: '',
    },
  });

  const onSubmit = async (values: ReservationFormValues) => {
    setSubmission({ status: 'loading' });

    const summary = [
      `Hotel Planet — Table Reservation Request`,
      `Guest: ${values.customerName}`,
      `Mobile: ${values.mobileNumber}`,
      `Email: ${values.email}`,
      `Date: ${values.date}`,
      `Time: ${values.time}`,
      `Guests: ${values.guests}`,
      values.specialRequests?.trim()
        ? `Special Requests: ${values.specialRequests.trim()}`
        : null,
    ]
      .filter(Boolean)
      .join('\n');

    const endpoint = restaurantConfig.reservation.backendEndpoint;

    if (!endpoint) {
      // Never fake a confirmed booking when backend is not configured
      await new Promise((r) => setTimeout(r, 350));
      setSubmission({
        status: 'backend_unconfigured',
        summary,
        whatsappText: encodeURIComponent(summary),
      });
      return;
    }

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        throw new Error(`Reservation service returned ${response.status}.`);
      }

      setSubmission({ status: 'submitted_live', summary });
    } catch (err) {
      setSubmission({
        status: 'error',
        message:
          err instanceof Error
            ? err.message
            : 'Unable to submit your reservation request right now. Please contact the restaurant directly.',
      });
    }
  };

  const handleCopySummary = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard blocked in restricted iframe context
    }
  };

  const whatsappHref =
    restaurantConfig.contact.whatsappNumber && submission.status === 'backend_unconfigured'
      ? `https://wa.me/${restaurantConfig.contact.whatsappNumber}?text=${submission.whatsappText}`
      : null;

  return (
    <section
      id="reservation"
      className="relative scroll-mt-20 border-t border-[#C9A461]/15 bg-[#0D0B09] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Editorial Guidance */}
          <div className="lg:col-span-5">
            <SectionHeading
              indexLabel="07"
              eyebrow="Table Reservation"
              title="Reserve Your Evening at Hotel Planet"
              subtitle="Share your preferred date, seating hour, and party details. Dietary preferences, Jain preparations, and celebration notes can be included in your request."
            />

            <div className="mt-10 border-t border-white/10 pt-8 space-y-5 text-sm text-[#A89E8E]">
              <div>
                <p className="text-xs tracking-[0.16em] text-[#C9A461]">
                  Booking Notice
                </p>
                <p className="mt-2 leading-relaxed">
                  {restaurantConfig.reservation.backendEndpoint
                    ? 'Online reservation requests are forwarded directly to Hotel Planet’s dining desk.'
                    : 'Automated online booking is not yet connected to a live server. Submitting this form validates and prepares your request summary for direct WhatsApp or phone confirmation without faking a booking.'}
                </p>
              </div>

              <div className="border border-[#C9A461]/20 bg-[#12100E] p-5 space-y-2">
                <p className="text-xs tracking-[0.16em] text-[#DFBE7D]">
                  Direct Concierge Channels
                </p>
                <p className="text-xs text-[#A89E8E]">
                  Phone: {restaurantConfig.contact.phoneDisplay}
                </p>
                <p className="text-xs text-[#A89E8E]">
                  WhatsApp: {restaurantConfig.contact.whatsappDisplay}
                </p>
              </div>
            </div>
          </div>

          {/* Right Validated Reservation Form */}
          <div className="lg:col-span-7 border border-[#C9A461]/25 bg-[#12100E] p-6 sm:p-10">
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="customerName"
                    className="block text-xs font-medium tracking-wide text-[#F3ECE0]/90"
                  >
                    Guest Name *
                  </label>
                  <input
                    id="customerName"
                    type="text"
                    autoComplete="name"
                    placeholder="Full name"
                    {...register('customerName')}
                    className="mt-2 min-h-[46px] w-full border border-white/15 bg-[#090807] px-4 text-sm text-[#F3ECE0] placeholder:text-[#A89E8E]/50 focus:border-[#C9A461] focus:outline-none"
                  />
                  {errors.customerName && (
                    <p className="mt-1.5 text-xs text-amber-400">
                      {errors.customerName.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="mobileNumber"
                    className="block text-xs font-medium tracking-wide text-[#F3ECE0]/90"
                  >
                    Mobile Number *
                  </label>
                  <input
                    id="mobileNumber"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+91 98XXX XXXXX"
                    {...register('mobileNumber')}
                    className="mt-2 min-h-[46px] w-full border border-white/15 bg-[#090807] px-4 text-sm text-[#F3ECE0] placeholder:text-[#A89E8E]/50 focus:border-[#C9A461] focus:outline-none tabular-nums"
                  />
                  {errors.mobileNumber && (
                    <p className="mt-1.5 text-xs text-amber-400">
                      {errors.mobileNumber.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-medium tracking-wide text-[#F3ECE0]/90"
                  >
                    Email Address *
                  </label>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="guest@example.com"
                    {...register('email')}
                    className="mt-2 min-h-[46px] w-full border border-white/15 bg-[#090807] px-4 text-sm text-[#F3ECE0] placeholder:text-[#A89E8E]/50 focus:border-[#C9A461] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-amber-400">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="guests"
                    className="block text-xs font-medium tracking-wide text-[#F3ECE0]/90"
                  >
                    Number of Guests *
                  </label>
                  <input
                    id="guests"
                    type="number"
                    min={1}
                    max={restaurantConfig.reservation.maxPartySize}
                    {...register('guests', { valueAsNumber: true })}
                    className="mt-2 min-h-[46px] w-full border border-white/15 bg-[#090807] px-4 text-sm text-[#F3ECE0] focus:border-[#C9A461] focus:outline-none tabular-nums"
                  />
                  {errors.guests && (
                    <p className="mt-1.5 text-xs text-amber-400">
                      {errors.guests.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="date"
                    className="block text-xs font-medium tracking-wide text-[#F3ECE0]/90"
                  >
                    Preferred Date *
                  </label>
                  <input
                    id="date"
                    type="date"
                    min={todayIso}
                    {...register('date')}
                    className="mt-2 min-h-[46px] w-full border border-white/15 bg-[#090807] px-4 text-sm text-[#F3ECE0] focus:border-[#C9A461] focus:outline-none tabular-nums"
                  />
                  {errors.date && (
                    <p className="mt-1.5 text-xs text-amber-400">
                      {errors.date.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="time"
                    className="block text-xs font-medium tracking-wide text-[#F3ECE0]/90"
                  >
                    Preferred Seating Time *
                  </label>
                  <select
                    id="time"
                    {...register('time')}
                    className="mt-2 min-h-[46px] w-full border border-white/15 bg-[#090807] px-4 text-sm text-[#F3ECE0] focus:border-[#C9A461] focus:outline-none tabular-nums"
                  >
                    {restaurantConfig.reservation.timeSlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                  {errors.time && (
                    <p className="mt-1.5 text-xs text-amber-400">
                      {errors.time.message}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="specialRequests"
                  className="block text-xs font-medium tracking-wide text-[#F3ECE0]/90"
                >
                  Special Requests (Optional)
                </label>
                <textarea
                  id="specialRequests"
                  rows={3}
                  placeholder="Jain dietary preparation, celebration note, seating preference..."
                  {...register('specialRequests')}
                  className="mt-2 w-full border border-white/15 bg-[#090807] p-4 text-sm text-[#F3ECE0] placeholder:text-[#A89E8E]/50 focus:border-[#C9A461] focus:outline-none"
                />
                {errors.specialRequests && (
                  <p className="mt-1.5 text-xs text-amber-400">
                    {errors.specialRequests.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={submission.status === 'loading'}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 bg-[#C9A461] px-6 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#090807] hover:bg-[#DFBE7D] disabled:opacity-60 transition-colors cursor-pointer"
              >
                {submission.status === 'loading' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Validating Reservation Request...</span>
                  </>
                ) : (
                  <span>Prepare Reservation Request</span>
                )}
              </button>
            </form>

            {/* Honest Outcome Panels */}
            {submission.status === 'backend_unconfigured' && (
              <div
                role="status"
                className="mt-6 border border-amber-500/45 bg-[#19130B] p-5 space-y-4"
              >
                <div className="flex items-start gap-3">
                  <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                  <div>
                    <h4 className="font-serif text-xl text-[#F3ECE0]">
                      Request Not Submitted Automatically
                    </h4>
                    <p className="mt-1 text-xs text-[#F3ECE0]/80 leading-relaxed">
                      Hotel Planet’s online reservation backend is not configured yet, so no table has been booked automatically. Please complete your request using one of the direct channels below.
                    </p>
                  </div>
                </div>

                <pre className="whitespace-pre-wrap border border-white/10 bg-[#090807] p-3.5 text-xs text-[#A89E8E] font-sans leading-relaxed">
                  {submission.summary}
                </pre>

                <div className="flex flex-wrap items-center gap-3">
                  {whatsappHref ? (
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-2 bg-[#C9A461] px-4 py-2 text-xs font-semibold text-[#090807] hover:bg-[#DFBE7D] transition-colors"
                    >
                      <MessageSquare className="h-4 w-4" />
                      <span>Send via WhatsApp</span>
                    </a>
                  ) : (
                    <span className="text-xs text-[#A89E8E]">
                      WhatsApp concierge: {restaurantConfig.contact.whatsappDisplay}
                    </span>
                  )}

                  {restaurantConfig.contact.phoneHref && (
                    <a
                      href={restaurantConfig.contact.phoneHref}
                      className="inline-flex min-h-[42px] items-center gap-2 border border-[#C9A461]/50 px-4 py-2 text-xs font-medium text-[#DFBE7D] hover:bg-[#C9A461] hover:text-[#090807] transition-colors"
                    >
                      <Phone className="h-4 w-4" />
                      <span>Call {restaurantConfig.contact.phoneDisplay}</span>
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => handleCopySummary(submission.summary)}
                    className="inline-flex min-h-[42px] items-center gap-2 border border-white/20 px-4 py-2 text-xs font-medium text-[#F3ECE0] hover:border-[#C9A461] transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-[#C9A461]" />
                        <span>Summary Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        <span>Copy Request Summary</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            {submission.status === 'submitted_live' && (
              <div
                role="status"
                className="mt-6 border border-[#C9A461]/50 bg-[#14120D] p-5 flex items-start gap-3"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#C9A461]" />
                <div>
                  <h4 className="font-serif text-xl text-[#F3ECE0]">
                    Reservation Request Received
                  </h4>
                  <p className="mt-1 text-xs text-[#A89E8E] leading-relaxed">
                    Your table request has been sent to Hotel Planet. Our team will confirm availability via your provided contact details.
                  </p>
                </div>
              </div>
            )}

            {submission.status === 'error' && (
              <div
                role="alert"
                className="mt-6 border border-red-500/40 bg-red-950/30 p-4 text-xs text-red-200"
              >
                {submission.message}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
