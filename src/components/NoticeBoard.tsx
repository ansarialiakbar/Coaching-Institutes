"use client";

import { useState } from "react";
import { CalendarDays } from "lucide-react";
import { instituteData, type CourseCategorySlug } from "@/data/institute";

type FilterValue = "all" | CourseCategorySlug;

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: "all", label: "All Updates" },
  { value: "boards", label: "Boards" },
  { value: "government-exams", label: "Government Exams" },
  { value: "competitive-exams", label: "Competitive Exams" },
];

export function NoticeBoard() {
  const [filter, setFilter] = useState<FilterValue>("all");

  const visibleNotices =
    filter === "all"
      ? instituteData.notices
      : instituteData.notices.filter(
          (notice) => notice.category === "all" || notice.category === filter
        );

  return (
    <div>
      {/* Filter tabs */}
      <div
        role="tablist"
        aria-label="Filter notice board updates"
        className="flex flex-wrap gap-2 mb-6"
      >
        {FILTERS.map((item) => {
          const active = filter === item.value;
          return (
            <button
              key={item.value}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(item.value)}
              className={`rounded-md px-3.5 py-2 text-sm font-medium transition-colors min-h-[40px] cursor-pointer ${
                active
                  ? "bg-navy text-ivory"
                  : "bg-paper border border-stone text-ink hover:border-navy"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Notice rows */}
      <div className="bg-paper border border-stone rounded-lg divide-y divide-stone">
        {visibleNotices.map((notice) => (
          <article
            key={notice.id}
            className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-6"
          >
            <div className="sm:w-36 shrink-0 flex items-center sm:flex-col sm:items-start gap-2 sm:gap-1">
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy tabular-nums">
                <CalendarDays
                  className="h-4 w-4 text-gold-text shrink-0"
                  aria-hidden="true"
                />
                {notice.date}
              </span>
              <span className="inline-block rounded bg-ivory border border-stone px-2 py-0.5 text-xs font-medium text-gold-text">
                {notice.type}
              </span>
            </div>

            <div className="min-w-0">
              <h3 className="font-serif text-lg sm:text-xl font-medium text-navy leading-snug">
                {notice.title}
              </h3>
              <p className="mt-1 text-sm text-muted leading-relaxed">
                {notice.detail}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
