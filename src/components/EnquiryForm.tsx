"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, AlertCircle, Info } from "lucide-react";
import { instituteData, type CourseCategorySlug } from "@/data/institute";

interface EnquiryFormProps {
  defaultCourse?: CourseCategorySlug | "";
  heading?: string;
  subheading?: string;
}

interface FormValues {
  name: string;
  phone: string;
  qualification: string;
  course: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  qualification?: string;
  course?: string;
}

const COURSE_OPTIONS = [
  { value: "boards", label: "Board Preparation (Classes 9–12)" },
  { value: "government-exams", label: "Government Exams (SSC, Banking, Railway, Police, State PSC)" },
  { value: "competitive-exams", label: "Competitive Exams (JEE, NEET, CUET, NDA)" },
];

const QUALIFICATION_OPTIONS = [
  "Class 9",
  "Class 10",
  "Class 11",
  "Class 12",
  "Class 12 Pass / Dropper",
  "Graduate / Final Year",
  "Parent / Guardian enquiring",
];

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  const trimmedName = values.name.trim();
  const digits = values.phone.replace(/\D/g, "");

  if (trimmedName.length < 2) {
    errors.name = "Please enter the student's or parent's full name.";
  }

  // Allow optional +91 prefix or plain 10-digit Indian mobile number
  const normalizedPhone = digits.length === 12 && digits.startsWith("91") ? digits.slice(2) : digits;
  if (!/^[6-9]\d{9}$/.test(normalizedPhone)) {
    errors.phone = "Enter a valid 10-digit Indian mobile number (starting with 6–9).";
  }

  if (!values.qualification) {
    errors.qualification = "Please select your current class or qualification.";
  }

  if (!values.course) {
    errors.course = "Please choose a course category.";
  }

  return errors;
}

export function EnquiryForm({
  defaultCourse = "",
  heading = "Book a Free Demo Class",
  subheading = "Share a few details below and our academic counsellor will call you back with batch timings and demo class slots.",
}: EnquiryFormProps) {
  const [values, setValues] = useState<FormValues>({
    name: "",
    phone: "",
    qualification: "",
    course: defaultCourse,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<keyof FormValues, boolean>>({
    name: false,
    phone: false,
    qualification: false,
    course: false,
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field: keyof FormValues, value: string) => {
    const next = { ...values, [field]: value };
    setValues(next);
    if (touched[field]) {
      const nextErrors = validate(next);
      setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
    }
  };

  const handleBlur = (field: keyof FormValues) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const nextErrors = validate(values);
    setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    setTouched({
      name: true,
      phone: true,
      qualification: true,
      course: true,
    });

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmitted(true);
  };

  const resetForm = () => {
    setValues({
      name: "",
      phone: "",
      qualification: "",
      course: defaultCourse,
    });
    setErrors({});
    setTouched({
      name: false,
      phone: false,
      qualification: false,
      course: false,
    });
    setSubmitted(false);
  };

  if (submitted) {
    const selectedCourseLabel =
      COURSE_OPTIONS.find((opt) => opt.value === values.course)?.label || values.course;

    return (
      <div
        role="status"
        aria-live="polite"
        className="bg-paper border border-stone rounded-lg p-6 sm:p-8"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="h-6 w-6 text-whatsapp shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div>
            <h3 className="font-serif text-2xl font-medium text-navy">
              Enquiry recorded (Demo only)
            </h3>
            <p className="mt-2 text-sm sm:text-base text-ink leading-relaxed">
              Thank you, <span className="font-semibold">{values.name}</span>. Your
              interest in <span className="font-semibold">{selectedCourseLabel}</span> (
              {values.qualification}) passed validation.
            </p>
            <div className="mt-4 rounded-md border border-gold/50 bg-ivory px-4 py-3 flex items-start gap-2.5 text-sm text-ink">
              <Info
                className="h-4 w-4 text-gold-text shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>
                <strong>Demo mode notice:</strong> This is a frontend-only demonstration
                for {instituteData.name}. <strong>Nothing was actually sent</strong> or
                stored on any server.
              </span>
            </div>
            <button
              type="button"
              onClick={resetForm}
              className="mt-6 inline-flex items-center justify-center rounded-md border border-navy px-4 py-2.5 text-sm font-semibold text-navy hover:bg-ivory transition-colors cursor-pointer"
            >
              Submit another demo enquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-paper border border-stone rounded-lg p-6 sm:p-8">
      <h3 className="font-serif text-2xl sm:text-[28px] font-medium text-navy leading-snug">
        {heading}
      </h3>
      <p className="mt-2 text-sm sm:text-base text-muted leading-relaxed">
        {subheading}
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
        <div>
          <label
            htmlFor="enquiry-name"
            className="block text-sm font-semibold text-navy mb-1.5"
          >
            Student or Parent Name <span className="text-gold-text">*</span>
          </label>
          <input
            id="enquiry-name"
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={(e) => handleChange("name", e.target.value)}
            onBlur={() => handleBlur("name")}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "enquiry-name-error" : undefined}
            placeholder="e.g. Aarav Sharma"
            className={`w-full rounded-md border bg-paper px-3.5 py-2.5 text-base text-ink placeholder:text-muted/60 transition-colors min-h-[44px] ${
              errors.name
                ? "border-red-700 focus:border-red-700"
                : "border-stone focus:border-navy"
            }`}
          />
          {errors.name && (
            <p
              id="enquiry-name-error"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="enquiry-phone"
            className="block text-sm font-semibold text-navy mb-1.5"
          >
            Mobile Number (WhatsApp preferred) <span className="text-gold-text">*</span>
          </label>
          <input
            id="enquiry-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            onBlur={() => handleBlur("phone")}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "enquiry-phone-error" : undefined}
            placeholder="10-digit mobile number"
            className={`w-full rounded-md border bg-paper px-3.5 py-2.5 text-base text-ink placeholder:text-muted/60 transition-colors min-h-[44px] tabular-nums ${
              errors.phone
                ? "border-red-700 focus:border-red-700"
                : "border-stone focus:border-navy"
            }`}
          />
          {errors.phone && (
            <p
              id="enquiry-phone-error"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.phone}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="enquiry-qualification"
              className="block text-sm font-semibold text-navy mb-1.5"
            >
              Class or Qualification <span className="text-gold-text">*</span>
            </label>
            <select
              id="enquiry-qualification"
              name="qualification"
              value={values.qualification}
              onChange={(e) => handleChange("qualification", e.target.value)}
              onBlur={() => handleBlur("qualification")}
              aria-invalid={Boolean(errors.qualification)}
              aria-describedby={
                errors.qualification ? "enquiry-qualification-error" : undefined
              }
              className={`w-full rounded-md border bg-paper px-3.5 py-2.5 text-base text-ink transition-colors min-h-[44px] ${
                errors.qualification
                  ? "border-red-700 focus:border-red-700"
                  : "border-stone focus:border-navy"
              }`}
            >
              <option value="">Select class / level</option>
              {QUALIFICATION_OPTIONS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
            {errors.qualification && (
              <p
                id="enquiry-qualification-error"
                role="alert"
                className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {errors.qualification}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="enquiry-course"
              className="block text-sm font-semibold text-navy mb-1.5"
            >
              Course Interested In <span className="text-gold-text">*</span>
            </label>
            <select
              id="enquiry-course"
              name="course"
              value={values.course}
              onChange={(e) => handleChange("course", e.target.value)}
              onBlur={() => handleBlur("course")}
              aria-invalid={Boolean(errors.course)}
              aria-describedby={errors.course ? "enquiry-course-error" : undefined}
              className={`w-full rounded-md border bg-paper px-3.5 py-2.5 text-base text-ink transition-colors min-h-[44px] ${
                errors.course
                  ? "border-red-700 focus:border-red-700"
                  : "border-stone focus:border-navy"
              }`}
            >
              <option value="">Select course</option>
              {COURSE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            {errors.course && (
              <p
                id="enquiry-course-error"
                role="alert"
                className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {errors.course}
              </p>
            )}
          </div>
        </div>

        <button
          type="submit"
          className="w-full rounded-md bg-navy px-5 py-3 text-base font-semibold text-ivory hover:bg-navy-deep transition-colors min-h-[48px] cursor-pointer"
        >
          Request a Callback
        </button>

        <p className="text-xs text-muted leading-relaxed">
          {instituteData.isDemoMode
            ? "Demo form only: validates your entries locally and does not transmit or save any personal information."
            : "We only use your number to share batch timings and demo class details."}
        </p>
      </form>
    </div>
  );
}
