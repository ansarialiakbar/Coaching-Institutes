import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check, ChevronRight } from "lucide-react";
import { instituteData } from "@/data/institute";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${instituteData.name}'s teaching approach, small-batch classroom discipline, facilities, and senior faculty mentors.`,
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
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
                About
              </li>
            </ol>
          </nav>

          <div className="max-w-3xl">
            <h1 className="font-serif text-3xl sm:text-5xl font-medium leading-[1.14]">
              Steady teaching built on clarity and accountability
            </h1>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-ivory/80 max-w-2xl">
              {instituteData.about.mission}
            </p>
          </div>
        </div>
      </section>

      {/* Story + Photo */}
      <section className="bg-ivory py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-navy">
                How our classrooms run
              </h2>
              {instituteData.about.story.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-base leading-relaxed text-ink max-w-prose"
                >
                  {paragraph}
                </p>
              ))}

              <dl className="pt-4 border-t border-stone grid grid-cols-2 gap-6">
                {instituteData.keyFacts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="text-xs text-muted">{fact.label}</dt>
                    <dd className="mt-0.5 text-base font-semibold text-navy">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-stone bg-paper">
                <Image
                  src={instituteData.hero.image}
                  alt={instituteData.hero.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              {instituteData.isDemoMode && (
                <p className="mt-2.5 text-xs text-muted text-right">
                  Illustrative classroom photograph (demo preview)
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Teaching Pillars */}
      <section className="bg-paper py-14 md:py-20 border-y border-stone">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-navy">
              Our teaching philosophy
            </h2>
            <p className="mt-2 text-base text-muted">
              Four academic practices followed across every Board, Government Exam, and
              Competitive batch.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {instituteData.about.pillars.map((pillar) => (
              <article
                key={pillar.title}
                className="bg-ivory border border-stone rounded-lg p-6"
              >
                <h3 className="font-serif text-xl font-medium text-navy">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-ink leading-relaxed">
                  {pillar.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Faculty */}
      <section className="bg-ivory py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-navy">
              Academic leadership &amp; faculty
            </h2>
            <p className="mt-2 text-base text-muted">
              Every subject stream is guided directly by experienced senior teachers.
            </p>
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

      {/* Facilities & CTA */}
      <section className="bg-paper py-14 md:py-20 border-t border-stone">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-navy">
                Campus facilities
              </h2>
              <ul className="mt-6 space-y-3.5 text-base text-ink">
                {instituteData.about.facilities.map((facility) => (
                  <li key={facility} className="flex items-start gap-3">
                    <Check
                      className="h-5 w-5 text-gold-text shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{facility}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-navy text-ivory rounded-lg p-7 sm:p-8 border border-gold/30">
                <h2 className="font-serif text-2xl font-medium">
                  Visit the campus in person
                </h2>
                <p className="mt-3 text-sm sm:text-base text-ivory/80 leading-relaxed">
                  Meet our faculty, review printed study modules, and attend a free demo
                  session before taking admission.
                </p>
                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <Link
                    href="/#enquiry"
                    className="inline-flex items-center justify-center rounded-md bg-gold px-5 py-3 text-sm font-semibold text-navy-deep hover:bg-gold-hover transition-colors min-h-[44px]"
                  >
                    Book a Free Demo
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-md border border-ivory/30 px-5 py-3 text-sm font-medium text-ivory hover:border-gold hover:text-gold transition-colors min-h-[44px]"
                  >
                    View Address &amp; Map
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
