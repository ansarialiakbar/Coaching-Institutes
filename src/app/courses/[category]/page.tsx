import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Check,
  Clock,
  Calendar,
  Phone,
  MessageCircle,
  ChevronRight,
  Users,
} from "lucide-react";
import {
  instituteData,
  getCategoryBySlug,
  getWhatsAppUrl,
  type CourseCategorySlug,
} from "@/data/institute";
import { EnquiryForm } from "@/components/EnquiryForm";

export function generateStaticParams(): { category: CourseCategorySlug }[] {
  return instituteData.categories.map((cat) => ({
    category: cat.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const data = getCategoryBySlug(category);

  if (!data) {
    return {
      title: "Program Not Found",
    };
  }

  return {
    title: data.seoTitle.replace(` | ${instituteData.name}`, ""),
    description: data.seoDescription,
    alternates: {
      canonical: `/courses/${data.slug}`,
    },
    openGraph: {
      title: data.seoTitle,
      description: data.seoDescription,
    },
  };
}

export default async function CourseCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const data = getCategoryBySlug(category);

  if (!data) {
    notFound();
  }

  const categoryResults = instituteData.results.filter(
    (result) => result.category === data.slug
  );
  const otherCategories = instituteData.categories.filter(
    (cat) => cat.slug !== data.slug
  );

  const whatsappCourseMsg = `Hello ${instituteData.name}, I would like to know batch timings and fees for ${data.title} (${data.subtitle}).`;

  return (
    <>
      {/* Hero header */}
      <section className="bg-navy text-ivory border-b border-gold/30">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-ivory/70">
              <li>
                <Link href="/" className="hover:text-gold transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li className="text-ivory/85">Courses</li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li className="text-gold font-medium" aria-current="page">
                {data.title}
              </li>
            </ol>
          </nav>

          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-gold">{data.subtitle}</p>
            <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-medium leading-[1.14] text-ivory">
              {data.title}
            </h1>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-ivory/80 max-w-2xl">
              {data.description}
            </p>
            <p className="mt-4 inline-flex items-center gap-2 text-sm text-ivory/75">
              <Users className="h-4 w-4 text-gold shrink-0" aria-hidden="true" />
              <span>{data.whoItsFor}</span>
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href="#enquiry"
                className="inline-flex items-center justify-center rounded-md bg-gold px-6 py-3 text-base font-semibold text-navy-deep hover:bg-gold-hover transition-colors min-h-[48px]"
              >
                Book a Free Demo Class
              </a>
              <a
                href="#batches"
                className="inline-flex items-center justify-center rounded-md border border-ivory/30 px-6 py-3 text-base font-medium text-ivory hover:border-gold hover:text-gold transition-colors min-h-[48px]"
              >
                View Batch Timings
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Programs & Highlights */}
      <section className="bg-ivory py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Course list */}
            <div className="lg:col-span-8">
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-navy">
                Available courses
              </h2>
              <p className="mt-2 text-sm sm:text-base text-muted">
                All classroom programs include printed study material, weekly tests, and
                post-class doubt clinics.
              </p>

              <div className="mt-6 space-y-4">
                {data.programs.map((program) => (
                  <article
                    key={program.id}
                    className="bg-paper border border-stone rounded-lg p-5 sm:p-6"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                      <h3 className="font-serif text-xl font-medium text-navy">
                        {program.name}
                      </h3>
                      <span className="inline-flex self-start rounded bg-ivory border border-stone px-2.5 py-0.5 text-xs font-semibold text-gold-text shrink-0">
                        {program.batchMode}
                      </span>
                    </div>

                    <dl className="mt-4 pt-4 border-t border-stone grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                      <div>
                        <dt className="text-xs text-muted">Target level</dt>
                        <dd className="mt-0.5 font-medium text-ink">
                          {program.target}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-muted">Duration</dt>
                        <dd className="mt-0.5 font-medium text-ink tabular-nums">
                          {program.duration}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-muted">Subjects covered</dt>
                        <dd className="mt-0.5 font-medium text-ink">
                          {program.subjects}
                        </dd>
                      </div>
                    </dl>
                  </article>
                ))}
              </div>
            </div>

            {/* Key highlights sidebar */}
            <aside className="lg:col-span-4">
              <div className="bg-paper border border-stone rounded-lg p-6">
                <h2 className="font-serif text-xl font-medium text-navy">
                  What every batch includes
                </h2>
                <ul className="mt-4 space-y-3 text-sm text-ink leading-relaxed">
                  {data.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className="h-4 w-4 text-gold-text shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Fees on request card */}
                <div className="mt-6 pt-6 border-t border-stone">
                  <h3 className="font-serif text-lg font-medium text-navy">
                    Fees on request
                  </h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed">
                    {data.feeNote}
                  </p>
                  <div className="mt-4 flex flex-col gap-2.5">
                    <a
                      href={instituteData.contact.phoneHref}
                      className="inline-flex items-center justify-center gap-2 rounded-md bg-navy px-4 py-2.5 text-sm font-semibold text-ivory hover:bg-navy-deep transition-colors min-h-[44px]"
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      Call for fee details
                    </a>
                    <a
                      href={getWhatsAppUrl(whatsappCourseMsg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-md border border-navy px-4 py-2.5 text-sm font-semibold text-navy hover:bg-ivory transition-colors min-h-[44px]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Ask on WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Batch timings */}
      <section id="batches" className="bg-paper py-14 md:py-20 border-y border-stone">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-navy">
              Upcoming batch timings
            </h2>
            <p className="mt-2 text-sm sm:text-base text-muted">
              Indicative classroom schedule. Confirm seat availability during your demo
              visit.
            </p>
          </div>

          {/* Desktop table */}
          <div className="mt-8 hidden md:block overflow-x-auto border border-stone rounded-lg">
            <table className="w-full text-left border-collapse">
              <thead className="bg-ivory border-b border-stone">
                <tr>
                  <th
                    scope="col"
                    className="px-6 py-3.5 text-sm font-semibold text-navy"
                  >
                    Batch name
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3.5 text-sm font-semibold text-navy"
                  >
                    Days
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3.5 text-sm font-semibold text-navy"
                  >
                    Timing
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3.5 text-sm font-semibold text-navy"
                  >
                    Start date
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3.5 text-sm font-semibold text-navy"
                  >
                    Availability
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone bg-paper text-sm">
                {data.batches.map((batch) => (
                  <tr key={batch.batchName}>
                    <td className="px-6 py-4 font-medium text-navy">
                      {batch.batchName}
                    </td>
                    <td className="px-6 py-4 text-ink">{batch.days}</td>
                    <td className="px-6 py-4 text-ink tabular-nums">
                      {batch.time}
                    </td>
                    <td className="px-6 py-4 text-ink tabular-nums">
                      {batch.startDate}
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-block rounded bg-ivory border border-stone px-2.5 py-0.5 text-xs font-medium text-gold-text">
                        {batch.seatsNote}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <div className="mt-6 grid grid-cols-1 gap-4 md:hidden">
            {data.batches.map((batch) => (
              <div
                key={batch.batchName}
                className="bg-ivory border border-stone rounded-lg p-5 space-y-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-serif text-lg font-medium text-navy leading-snug">
                    {batch.batchName}
                  </h3>
                  <span className="rounded bg-paper border border-stone px-2 py-0.5 text-xs font-medium text-gold-text shrink-0">
                    {batch.seatsNote}
                  </span>
                </div>
                <p className="flex items-center gap-2 text-sm text-ink">
                  <Clock
                    className="h-4 w-4 text-gold-text shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    {batch.days} · <span className="tabular-nums">{batch.time}</span>
                  </span>
                </p>
                <p className="flex items-center gap-2 text-sm text-muted">
                  <Calendar
                    className="h-4 w-4 text-gold-text shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    Starts <span className="tabular-nums">{batch.startDate}</span>
                  </span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Category Results (Demo Data) */}
      {categoryResults.length > 0 && (
        <section className="bg-ivory py-14 md:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-navy">
                Sample {data.title.toLowerCase()} results
              </h2>
              <span className="inline-flex items-center rounded border border-gold/60 bg-paper px-2.5 py-0.5 text-xs font-semibold text-gold-text">
                Demo Data
              </span>
            </div>
            <p className="mt-2 text-sm text-muted">
              Placeholder outcomes displayed for client preview.
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {categoryResults.map((result) => (
                <article
                  key={result.id}
                  className="bg-paper border border-stone rounded-lg p-5 flex flex-col justify-between gap-3"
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
      )}

      {/* Enquiry Form */}
      <section
        id="enquiry"
        className="bg-navy py-14 md:py-20 border-t border-gold/30"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 text-ivory">
              <h2 className="font-serif text-3xl font-medium leading-tight">
                Enquire about {data.title}
              </h2>
              <p className="mt-4 text-base text-ivory/80 leading-relaxed">
                Reserve a free demo class or request the updated fee sheet and batch
                calendar for {data.subtitle}.
              </p>

              <div className="mt-8 pt-6 border-t border-white/15">
                <p className="text-xs font-semibold text-gold mb-3">
                  Explore other tracks
                </p>
                <div className="space-y-2">
                  {otherCategories.map((other) => (
                    <Link
                      key={other.slug}
                      href={`/courses/${other.slug}`}
                      className="block rounded-md border border-white/15 px-4 py-3 text-sm hover:border-gold transition-colors"
                    >
                      <span className="font-semibold text-ivory block">
                        {other.title}
                      </span>
                      <span className="text-xs text-ivory/70">{other.subtitle}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <EnquiryForm
                defaultCourse={data.slug}
                heading={`Book a ${data.title} demo class`}
                subheading="Our academic counsellor will share available seats, fee details, and demo timings."
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
