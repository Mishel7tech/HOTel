import { Clock, ExternalLink, Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import { restaurantConfig } from '../config/restaurantConfig';
import { SectionHeading } from './SectionHeading';

export function LocationContactSection() {
  const { contact, stills } = restaurantConfig;

  return (
    <section
      id="contact"
      className="relative scroll-mt-20 border-t border-[#C9A461]/15 bg-[#090807] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left: Structured Contact & Hours */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <SectionHeading
                indexLabel="08"
                eyebrow="Location & Contact"
                title="Visit Hotel Planet"
                subtitle="All address, telephone, WhatsApp, and service hours below read directly from Hotel Planet’s central configuration file."
              />

              {!contact.isConfigured && (
                <p className="mt-6 border border-[#C9A461]/25 bg-[#12100E] px-4 py-3 text-xs text-[#DFBE7D]">
                  Configuration notice: Street address, phone number, WhatsApp, and social URLs are currently configurable placeholders until verified details are entered in{' '}
                  <code className="text-[#F3ECE0]">src/config/restaurantConfig.ts</code>.
                </p>
              )}

              <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-8 border-t border-white/10 pt-8">
                <div>
                  <div className="flex items-center gap-2 text-xs tracking-[0.14em] text-[#C9A461]">
                    <MapPin className="h-4 w-4" />
                    <span>Address</span>
                  </div>
                  <p className="mt-3 text-sm text-[#F3ECE0] leading-relaxed">
                    {contact.addressLine1}
                  </p>
                  <p className="mt-1 text-xs text-[#A89E8E]">
                    {contact.addressLine2} · {contact.cityStatePostal}
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-xs tracking-[0.14em] text-[#C9A461]">
                    <Clock className="h-4 w-4" />
                    <span>Opening Hours</span>
                  </div>
                  <ul className="mt-3 space-y-1.5 text-sm">
                    {contact.openingHours.map((slot) => (
                      <li key={slot.days} className="flex justify-between gap-4 text-xs">
                        <span className="text-[#F3ECE0]">{slot.days}</span>
                        <span className="text-[#A89E8E] tabular-nums">{slot.hours}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-xs tracking-[0.14em] text-[#C9A461]">
                    <Phone className="h-4 w-4" />
                    <span>Telephone &amp; WhatsApp</span>
                  </div>
                  <div className="mt-3 space-y-2 text-xs">
                    {contact.phoneHref ? (
                      <a
                        href={contact.phoneHref}
                        className="block text-sm text-[#F3ECE0] hover:text-[#DFBE7D] transition-colors"
                      >
                        {contact.phoneDisplay}
                      </a>
                    ) : (
                      <p className="text-[#A89E8E]">{contact.phoneDisplay}</p>
                    )}

                    {contact.whatsappNumber ? (
                      <a
                        href={`https://wa.me/${contact.whatsappNumber}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#DFBE7D] hover:underline"
                      >
                        <MessageSquare className="h-3.5 w-3.5" />
                        <span>{contact.whatsappDisplay}</span>
                      </a>
                    ) : (
                      <p className="text-[#A89E8E]">{contact.whatsappDisplay}</p>
                    )}
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-xs tracking-[0.14em] text-[#C9A461]">
                    <Mail className="h-4 w-4" />
                    <span>Email &amp; Social</span>
                  </div>
                  <div className="mt-3 space-y-2 text-xs text-[#A89E8E]">
                    <p>
                      {contact.email ? (
                        <a
                          href={`mailto:${contact.email}`}
                          className="text-sm text-[#F3ECE0] hover:text-[#DFBE7D]"
                        >
                          {contact.email}
                        </a>
                      ) : (
                        'Email pending configuration'
                      )}
                    </p>
                    <div className="flex flex-wrap gap-3 pt-1">
                      {contact.socialLinks.map((social) =>
                        social.url ? (
                          <a
                            key={social.platform}
                            href={social.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#DFBE7D] hover:underline"
                          >
                            {social.platform}
                          </a>
                        ) : (
                          <span key={social.platform} className="text-[#A89E8E]/75">
                            {social.platform}
                          </span>
                        )
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Verified Exterior Reference & Directions Action */}
          <div className="lg:col-span-6 relative overflow-hidden border border-[#C9A461]/25 bg-[#12100E] flex flex-col justify-between">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#090807]">
              <img
                src={stills.v01Poster}
                alt="Hotel Planet exterior entrance and steps"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#12100E] via-[#12100E]/20 to-transparent"
              />
            </div>

            <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs tracking-[0.16em] text-[#C9A461]">
                  Directions
                </p>
                <h3 className="mt-1 font-serif text-2xl text-[#F3ECE0]">
                  Google Maps Navigation
                </h3>
                <p className="mt-1 text-xs text-[#A89E8E]">
                  {contact.googleMapsDirectionsUrl
                    ? 'Open verified directions to Hotel Planet.'
                    : 'Configure googleMapsDirectionsUrl in restaurantConfig.ts to activate direct turn-by-turn navigation.'}
                </p>
              </div>

              {contact.googleMapsDirectionsUrl ? (
                <a
                  href={contact.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 bg-[#C9A461] px-5 py-2.5 text-xs font-semibold text-[#090807] hover:bg-[#DFBE7D] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Get Directions</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : (
                <span className="inline-flex min-h-[44px] items-center border border-white/15 px-4 py-2 text-xs text-[#A89E8E] whitespace-nowrap shrink-0">
                  Directions URL Pending
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
