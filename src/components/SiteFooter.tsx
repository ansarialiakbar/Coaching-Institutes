import Link from "next/link";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { instituteData, getWhatsAppUrl } from "@/data/institute";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy text-ivory/90 border-t border-gold/30 pb-20 md:pb-0">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span
                className="h-8 w-8 rounded-md bg-navy-deep flex items-center justify-center border border-gold/50"
                aria-hidden="true"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M12 3L14.4 9.2L21 9.8L15.9 14L17.5 20.5L12 16.9L6.5 20.5L8.1 14L3 9.8L9.6 9.2L12 3Z"
                    stroke="#C89B3C"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="font-serif text-xl font-semibold text-ivory">
                {instituteData.name}
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-ivory/75 max-w-xs">
              {instituteData.tagline}
            </p>
            {instituteData.isDemoMode && (
              <p className="mt-4 inline-block rounded border border-gold/40 bg-navy-deep px-2.5 py-1 text-xs text-gold">
                Client Demo Site · Placeholder Content
              </p>
            )}
          </div>

          {/* Programs */}
          <div>
            <h2 className="font-serif text-base font-medium text-ivory mb-4">
              Programs
            </h2>
            <ul className="space-y-2.5 text-sm">
              {instituteData.categories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/courses/${cat.slug}`}
                    className="text-ivory/75 hover:text-gold transition-colors"
                  >
                    {cat.title}
                    <span className="block text-xs text-ivory/55">
                      {cat.shortTitle}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="font-serif text-base font-medium text-ivory mb-4">
              Institute
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/#results"
                  className="text-ivory/75 hover:text-gold transition-colors"
                >
                  Results
                </Link>
              </li>
              <li>
                <Link
                  href="/#faculty"
                  className="text-ivory/75 hover:text-gold transition-colors"
                >
                  Faculty
                </Link>
              </li>
              <li>
                <Link
                  href="/#notices"
                  className="text-ivory/75 hover:text-gold transition-colors"
                >
                  Notice Board
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-ivory/75 hover:text-gold transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-ivory/75 hover:text-gold transition-colors"
                >
                  Contact &amp; Map
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className="font-serif text-base font-medium text-ivory mb-4">
              Visit &amp; Contact
            </h2>
            <ul className="space-y-3 text-sm text-ivory/75">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="h-4 w-4 text-gold shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  {instituteData.contact.addressLines[0]}
                  <br />
                  {instituteData.contact.addressLines[1]}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone
                  className="h-4 w-4 text-gold shrink-0"
                  aria-hidden="true"
                />
                <a
                  href={instituteData.contact.phoneHref}
                  className="hover:text-gold transition-colors tabular-nums"
                >
                  {instituteData.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail
                  className="h-4 w-4 text-gold shrink-0"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${instituteData.contact.email}`}
                  className="hover:text-gold transition-colors break-all"
                >
                  {instituteData.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock
                  className="h-4 w-4 text-gold shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  {instituteData.contact.timings[0].days}:{" "}
                  <span className="tabular-nums">
                    {instituteData.contact.timings[0].hours}
                  </span>
                </span>
              </li>
            </ul>
            <div className="mt-4">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-sm font-medium text-gold hover:underline underline-offset-4"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-ivory/60">
          <p>
            © {year} {instituteData.name}. All rights reserved.
          </p>
          <p>
            {instituteData.isDemoMode
              ? "Demonstration site using placeholder data. No real admissions or messages are processed."
              : "Dedicated classroom coaching in Jaipur."}
          </p>
        </div>
      </div>
    </footer>
  );
}
