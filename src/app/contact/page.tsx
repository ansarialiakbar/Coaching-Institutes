import type { Metadata } from "next";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  ExternalLink,
  ChevronRight,
} from "lucide-react";
import { instituteData, getWhatsAppUrl } from "@/data/institute";
import { EnquiryForm } from "@/components/EnquiryForm";

export const metadata: Metadata = {
  title: "Contact, Address & Timings",
  description: `Visit or contact ${instituteData.name} for admission enquiries, free demo class slots, batch timings, and directions.`,
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      {/* Header band */}
      <section className="bg-navy text-ivory border-b border-gold/30">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-1.5 text-xs sm:text-sm text-ivory/70">
              <li>
                <Link href="/" className="hover:text-gold transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li className="text-gold font-medium" aria-current="page">
                Contact
              </li>
            </ol>
          </nav>

          <div className="max-w-2xl">
            <h1 className="font-serif text-3xl sm:text-5xl font-medium leading-[1.14]">
              Contact &amp; campus visit
            </h1>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-ivory/80">
              Reach out for admission counselling, batch timings, or a complimentary
              classroom demo session.
            </p>
            {instituteData.isDemoMode && (
              <p className="mt-4 inline-block rounded border border-gold/40 bg-navy-deep px-3 py-1 text-xs text-gold">
                Placeholder address, map location, and phone numbers for demo preview
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Contact Details + Enquiry Form */}
      <section className="bg-ivory py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Details */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-paper border border-stone rounded-lg p-6 space-y-5">
                <div className="flex items-start gap-3.5">
                  <MapPin
                    className="h-5 w-5 text-gold-text shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h2 className="font-serif text-lg font-medium text-navy">
                      Centre address
                    </h2>
                    <p className="mt-1 text-sm text-ink leading-relaxed">
                      {instituteData.contact.addressLines[0]}
                      <br />
                      {instituteData.contact.addressLines[1]}
                    </p>
                    <a
                      href={instituteData.contact.mapDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-text hover:underline underline-offset-4"
                    >
                      Open map directions
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="pt-5 border-t border-stone flex items-start gap-3.5">
                  <Phone
                    className="h-5 w-5 text-gold-text shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h2 className="font-serif text-lg font-medium text-navy">
                      Phone &amp; WhatsApp
                    </h2>
                    <p className="mt-1 text-sm text-ink tabular-nums">
                      <a
                        href={instituteData.contact.phoneHref}
                        className="font-semibold hover:text-gold-text transition-colors"
                      >
                        {instituteData.contact.phoneDisplay}
                      </a>
                    </p>
                    <a
                      href={getWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-whatsapp hover:underline underline-offset-4"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Chat on WhatsApp
                    </a>
                  </div>
                </div>

                <div className="pt-5 border-t border-stone flex items-start gap-3.5">
                  <Mail
                    className="h-5 w-5 text-gold-text shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h2 className="font-serif text-lg font-medium text-navy">
                      Email
                    </h2>
                    <a
                      href={`mailto:${instituteData.contact.email}`}
                      className="mt-1 block text-sm text-ink hover:text-gold-text transition-colors break-all"
                    >
                      {instituteData.contact.email}
                    </a>
                  </div>
                </div>

                <div className="pt-5 border-t border-stone flex items-start gap-3.5">
                  <Clock
                    className="h-5 w-5 text-gold-text shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="w-full">
                    <h2 className="font-serif text-lg font-medium text-navy">
                      Office &amp; class timings
                    </h2>
                    <dl className="mt-2 space-y-1.5 text-sm">
                      {instituteData.contact.timings.map((item) => (
                        <div
                          key={item.days}
                          className="flex flex-col sm:flex-row sm:justify-between gap-0.5"
                        >
                          <dt className="text-muted">{item.days}</dt>
                          <dd className="font-medium text-ink tabular-nums">
                            {item.hours}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              </div>
            </div>

            {/* Enquiry Form */}
            <div className="lg:col-span-7">
              <EnquiryForm
                heading="Send an admission enquiry"
                subheading="Leave your contact details and preferred exam track to schedule a callback or campus visit."
              />
            </div>
          </div>
        </div>
      </section>

      {/* Map Embed */}
      <section className="bg-paper py-14 md:py-20 border-t border-stone">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-navy">
                Location map
              </h2>
              <p className="mt-1 text-sm text-muted">
                Placeholder map view — update coordinates in `src/data/institute.ts` for a
                real client.
              </p>
            </div>
            <a
              href={instituteData.contact.mapDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy underline underline-offset-4 hover:text-gold-text shrink-0"
            >
              View larger map
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="overflow-hidden rounded-lg border border-stone bg-ivory aspect-[16/9] md:aspect-[21/9]">
            <iframe
              title={`${instituteData.name} location map (placeholder)`}
              src={instituteData.contact.mapEmbedUrl}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
