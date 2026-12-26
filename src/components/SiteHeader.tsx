"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import { instituteData } from "@/data/institute";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);

  // Close menus on route change
  useEffect(() => {
    setMobileOpen(false);
    setCoursesOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-40 bg-paper/95 backdrop-blur-sm border-b border-stone">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4">
        {/* Brand mark */}
        <Link
          href="/"
          className="flex items-center gap-2.5 group shrink-0"
          aria-label={`${instituteData.name} — Home`}
        >
          <span
            className="h-9 w-9 rounded-md bg-navy flex items-center justify-center border border-gold/50 transition-colors group-hover:bg-navy-deep"
            aria-hidden="true"
          >
            <svg
              width="20"
              height="20"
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
          <span className="font-serif text-xl font-semibold text-navy tracking-tight">
            {instituteData.name}
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-7">
          <Link
            href="/"
            className={`text-sm font-medium transition-colors ${
              isActive("/") && pathname === "/"
                ? "text-navy"
                : "text-muted hover:text-navy"
            }`}
          >
            Home
          </Link>

          <div
            className="relative"
            onMouseEnter={() => setCoursesOpen(true)}
            onMouseLeave={() => setCoursesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setCoursesOpen((prev) => !prev)}
              aria-expanded={coursesOpen}
              aria-haspopup="true"
              className={`flex items-center gap-1 text-sm font-medium transition-colors cursor-pointer ${
                isActive("/courses")
                  ? "text-navy"
                  : "text-muted hover:text-navy"
              }`}
            >
              Courses
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-150 ${
                  coursesOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            {coursesOpen && (
              <div className="absolute left-0 top-full pt-2 w-72">
                <div className="bg-paper border border-stone rounded-lg p-2 shadow-sm">
                  {instituteData.categories.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/courses/${cat.slug}`}
                      className="block rounded-md px-3.5 py-2.5 hover:bg-ivory transition-colors"
                    >
                      <span className="block text-sm font-semibold text-navy">
                        {cat.title}
                      </span>
                      <span className="block text-xs text-muted mt-0.5">
                        {cat.subtitle}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/#results"
            className="text-sm font-medium text-muted hover:text-navy transition-colors"
          >
            Results
          </Link>

          <Link
            href="/about"
            className={`text-sm font-medium transition-colors ${
              isActive("/about") ? "text-navy" : "text-muted hover:text-navy"
            }`}
          >
            About
          </Link>

          <Link
            href="/contact"
            className={`text-sm font-medium transition-colors ${
              isActive("/contact") ? "text-navy" : "text-muted hover:text-navy"
            }`}
          >
            Contact
          </Link>
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          <Link
            href={pathname === "/" ? "#enquiry" : "/#enquiry"}
            className="inline-flex items-center justify-center rounded-md bg-navy px-4 py-2.5 text-sm font-semibold text-ivory transition-colors hover:bg-navy-deep"
          >
            Book a Free Demo
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="md:hidden inline-flex items-center justify-center h-11 w-11 rounded-md border border-stone text-navy hover:bg-ivory transition-colors cursor-pointer"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="md:hidden bg-paper border-t border-stone px-4 pt-3 pb-6 space-y-1"
        >
          <Link
            href="/"
            className="block rounded-md px-3 py-2.5 text-base font-medium text-navy hover:bg-ivory"
          >
            Home
          </Link>

          <div className="py-1.5 px-3">
            <p className="text-xs font-semibold text-muted mb-1.5">Courses</p>
            <div className="space-y-1 pl-2 border-l-2 border-gold/60">
              {instituteData.categories.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/courses/${cat.slug}`}
                  className="block rounded-md px-2.5 py-2 text-sm font-medium text-ink hover:bg-ivory hover:text-navy"
                >
                  {cat.title}
                  <span className="block text-xs font-normal text-muted">
                    {cat.subtitle}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <Link
            href="/#results"
            className="block rounded-md px-3 py-2.5 text-base font-medium text-navy hover:bg-ivory"
          >
            Results
          </Link>

          <Link
            href="/about"
            className="block rounded-md px-3 py-2.5 text-base font-medium text-navy hover:bg-ivory"
          >
            About
          </Link>

          <Link
            href="/contact"
            className="block rounded-md px-3 py-2.5 text-base font-medium text-navy hover:bg-ivory"
          >
            Contact
          </Link>

          <div className="pt-3 px-3">
            <Link
              href={pathname === "/" ? "#enquiry" : "/#enquiry"}
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center rounded-md bg-navy px-4 py-3 text-sm font-semibold text-ivory hover:bg-navy-deep"
            >
              Book a Free Demo Class
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
