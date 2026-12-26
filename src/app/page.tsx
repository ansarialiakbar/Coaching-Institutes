import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  BookOpen,
  Landmark,
  Target,
  Phone,
  MessageCircle,
  Check,
  Quote,
} from "lucide-react";
import { instituteData, getWhatsAppUrl, type CourseCategorySlug } from "@/data/institute";
import { NoticeBoard } from "@/components/NoticeBoard";
import { EnquiryForm } from "@/components/EnquiryForm";

export const metadata: Metadata = {
  title: `${instituteData.name} — Board, Government & Competitive Exam Coaching`,
  description:
    "Join Star Academy for structured classroom coaching in Classes 9–12 Board Preparation, Government Exams (SSC, Banking, Railway, Police, State PSC), and JEE, NEET, CUET & NDA.",
  alternates: {
    canonical: "/",
  },
};

const categoryIconMap: Record<CourseCategorySlug, typeof BookOpen> = {
  boards: BookOpen,
  "government-exams": Landmark,
  "competitive-exams": Target,
};

export default function HomePage() {
  return (
    <>
      {/* 1. HERO SECTION (Deep Navy #10203A) */}
      <section className="bg-navy text-ivory border-b border-gold/30">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <h1 className="font-serif text-[2.25rem] sm:text-5xl font-medium leading-[1.12] tracking-tight text-ivory max-w-xl">
                {instituteData.hero.headline}
              </h1>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-ivory/80 max-w-lg">
                {instituteData.hero.subheadline}
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4">
                <a
                  href="#enquiry"
                  className="inline-flex items-center justify-center rounded-md bg-gold px-6 py-3.5 text-base font-semibold text-navy-deep hover:bg-gold-hover transition-colors min-h-[48px]"
                >
                  {instituteData.hero.primaryCta}
                </a>
                <a
                  href="#programs"
                  className="inline-flex items-center justify-center rounded-md border border-ivory/30 px-6 py-3.5 text-base font-medium text-ivory hover:border-gold hover:text-gold transition-colors min-h-[48px]"
                >
                  {instituteData.hero.secondaryCta}
                </a>
              </div>

              <dl className="mt-10 pt-8 border-t border-white/15 grid grid-cols-2 gap-x-6 gap-y-4">
                {instituteData.keyFacts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="text-xs text-ivory/65">{fact.label}</dt>
                    <dd className="mt-0.5 text-sm sm:text-base font-semibold text-ivory">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-gold/30 bg-navy-deep">
                <Image
                  src={instituteData.hero.image}
                  alt={instituteData.hero.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <p className="mt-3 text-xs text-ivory/65 text-right">
                Small-group classroom mentoring at {instituteData.name}
                {instituteData.isDemoMode ? " (illustrative image)" : ""}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THREE CATEGORY CARDS */}
      <section id="programs" className="bg-ivory py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-navy leading-tight">
              Three focused classroom tracks
            </h2>
            <p className="mt-3 text-base text-muted leading-relaxed">
              Every program follows a planned syllabus calendar, weekly testing schedule,
              and dedicated faculty mentoring.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {instituteData.categories.map((cat) => {
              const Icon = categoryIconMap[cat.slug];
              return (
                <article
                  key={cat.slug}
                  className="bg-paper border border-stone rounded-lg p-6 sm:p-7 flex flex-col transition-colors hover:border-navy/40"
                >
                  <div className="h-11 w-11 rounded-md bg-ivory border border-stone flex items-center justify-center text-navy">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>

                  <h3 className="mt-5 font-serif text-2xl font-medium text-navy">
                    {cat.title}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-gold-text">
                    {cat.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ink">
                    {cat.description}
                  </p>

                  <ul className="mt-5 space-y-2 text-sm text-muted border-t border-stone pt-4 flex-1">
                    {cat.highlights.slice(0, 3).map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check
                          className="h-4 w-4 text-gold-text shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={`/courses/${cat.slug}`}
                    className="mt-6 inline-flex items-center justify-center rounded-md border border-navy px-4 py-2.5 text-sm font-semibold text-navy hover:bg-navy hover:text-ivory transition-colors min-h-[44px]"
                  >
                    View courses and timings
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. RESULTS SECTION (White #FFFFFF · Clearly labeled demo data) */}
      <section id="results" className="bg-paper py-16 md:py-24 border-y border-stone">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-navy leading-tight">
                  Recent student results
                </h2>
                <span className="inline-flex items-center rounded border border-gold/60 bg-ivory px-2.5 py-0.5 text-xs font-semibold text-gold-text">
                  Demo Data
                </span>
              </div>
              <p className="mt-3 text-base text-muted leading-relaxed">
                Sample academic outcomes shown for demonstration purposes only. Replace
                these entries in the central data file with verified student results.
              </p>
            </div>
          </div>

          {/* Summary band */}
          <dl className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-px bg-stone border border-stone rounded-lg overflow-hidden">
            {instituteData.resultSummary.map((item) => (
              <div key={item.label} className="bg-ivory p-5 sm:p-6">
                <dd className="font-serif text-3xl sm:text-4xl font-medium text-navy tabular-nums">
                  {item.value}
                </dd>
                <dt className="mt-1.5 text-xs sm:text-sm text-muted leading-snug">
                  {item.label}
                </dt>
              </div>
            ))}
          </dl>

          {/* Individual result rows/cards */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {instituteData.results.map((result) => (
              <article
                key={result.id}
                className="border border-stone rounded-lg p-5 bg-paper flex flex-col justify-between gap-3"
              >
                <div>
                  <p className="text-xs font-medium text-muted">
                    {result.exam} · {result.year}
                  </p>
                  <h3 className="mt-1 font-serif text-xl font-medium text-navy">
                    {result.name}
                  </h3>
                </div>
                <p className="text-base font-semibold text-gold-text tabular-nums border-t border-stone pt-3">
                  {result.achievement}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FACULTY SECTION */}
      <section id="faculty" className="bg-ivory py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-navy leading-tight">
                Experienced subject faculty
              </h2>
              <p className="mt-3 text-base text-muted leading-relaxed">
                Senior educators lead every batch directly—from foundation concepts to final
                pre-exam revision.
              </p>
            </div>
            <Link
              href="/about"
              className="text-sm font-semibold text-navy underline underline-offset-4 hover:text-gold-text transition-colors shrink-0"
            >
              Read about our approach
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {instituteData.faculty.map((member) => (
              <article
                key={member.id}
                className="bg-paper border border-stone rounded-lg overflow-hidden flex flex-col"
              >
                <div className="relative aspect-[3/4] w-full bg-ivory">
                  <Image
                    src={member.image}
                    alt={member.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="font-serif text-xl font-medium text-navy">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-gold-text">
                    {member.role}
                  </p>
                  <p className="mt-2.5 text-sm text-ink leading-relaxed flex-1">
                    {member.bio}
                  </p>
                  <p className="mt-4 pt-3 border-t border-stone text-xs text-muted">
                    {member.qualification} · {member.experience}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. TESTIMONIALS SECTION (Clearly labeled demo data) */}
      <section className="bg-paper py-16 md:py-24 border-y border-stone">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-navy leading-tight">
                What parents and students say
              </h2>
              <span className="inline-flex items-center rounded border border-gold/60 bg-ivory px-2.5 py-0.5 text-xs font-semibold text-gold-text">
                Demo Data
              </span>
            </div>
            <p className="mt-3 text-base text-muted leading-relaxed">
              Illustrative feedback representing the typical parent and student experience.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {instituteData.testimonials.map((item) => (
              <figure
                key={item.id}
                className="bg-ivory border border-stone rounded-lg p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <Quote
                    className="h-6 w-6 text-gold-text/70 mb-4"
                    aria-hidden="true"
                  />
                  <blockquote className="text-base leading-relaxed text-ink">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>
                <figcaption className="mt-6 pt-4 border-t border-stone">
                  <p className="font-serif text-lg font-medium text-navy">
                    {item.author}
                  </p>
                  <p className="text-xs text-muted mt-0.5">{item.relation}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 6. NOTICE BOARD */}
      <section id="notices" className="bg-ivory py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-navy leading-tight">
              Notice board
            </h2>
            <p className="mt-3 text-base text-muted leading-relaxed">
              Upcoming batch start dates, scholarship tests, and open mock exam schedules.
            </p>
          </div>

          <NoticeBoard />
        </div>
      </section>

      {/* 7. ENQUIRY FORM BAND */}
      <section id="enquiry" className="bg-navy py-16 md:py-24 border-t border-gold/30">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 text-ivory">
              <h2 className="font-serif text-3xl sm:text-4xl font-medium leading-tight">
                Plan a visit or attend a free demo class
              </h2>
              <p className="mt-4 text-base text-ivory/80 leading-relaxed">
                Parents and students are welcome to sit in on a regular classroom session,
                inspect our study material, and discuss realistic batch options before
                enrolling.
              </p>

              <div className="mt-8 space-y-4 border-t border-white/15 pt-6">
                <a
                  href={instituteData.contact.phoneHref}
                  className="flex items-center gap-3 text-ivory hover:text-gold transition-colors"
                >
                  <span className="h-10 w-10 rounded-md bg-navy-deep border border-gold/40 flex items-center justify-center shrink-0">
                    <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-xs text-ivory/65">Call admissions</span>
                    <span className="text-base font-semibold tabular-nums">
                      {instituteData.contact.phoneDisplay}
                    </span>
                  </span>
                </a>

                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-ivory hover:text-gold transition-colors"
                >
                  <span className="h-10 w-10 rounded-md bg-navy-deep border border-gold/40 flex items-center justify-center shrink-0">
                    <MessageCircle className="h-4 w-4 text-gold" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-xs text-ivory/65">WhatsApp enquiry</span>
                    <span className="text-base font-semibold">
                      Message our counsellor
                    </span>
                  </span>
                </a>
              </div>

              <p className="mt-8 text-xs text-ivory/60 leading-relaxed">
                Campus hours: {instituteData.contact.timings[0].days},{" "}
                <span className="tabular-nums">
                  {instituteData.contact.timings[0].hours}
                </span>
                <br />
                {instituteData.contact.addressLines[1]}
              </p>
            </div>

            <div className="lg:col-span-7">
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
