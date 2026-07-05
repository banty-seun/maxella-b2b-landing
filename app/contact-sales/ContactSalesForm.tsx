"use client";

import { useState } from "react";

function Required() {
  return <span className="text-[#ef4444]"> *</span>;
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="font-[var(--font-dm-sans)] font-medium text-[13px] md:text-[14px] text-[#0d1b2a]">
        {label}
        {required && <Required />}
      </span>
      {children}
    </label>
  );
}

const inputClasses =
  "h-[44px] w-full rounded-[6px] border border-[rgba(13,27,42,0.12)] bg-white px-3.5 text-[14px] text-[#0d1b2a] placeholder-[#94a3b8] focus:outline-none focus:border-[#6b21d4] focus:ring-2 focus:ring-[#6b21d4]/15 transition";

const selectClasses = `${inputClasses} appearance-none pr-10 bg-white`;

function ChevronDown() {
  return (
    <svg
      aria-hidden
      className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
    >
      <path
        d="M6 9l6 6 6-6"
        stroke="#64748b"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function ContactSalesForm() {
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="rounded-[16px] bg-white shadow-card p-6 md:p-8 lg:p-10 border border-[rgba(13,27,42,0.04)]">
      <h2 className="font-[var(--font-poppins)] font-bold text-[#0d1b2a] text-[18px] md:text-[20px] pb-4 border-b border-[rgba(13,27,42,0.08)]">
        Kindly Input Your Information Below
      </h2>

      {submitted ? (
        <div className="py-12 text-center">
          <div className="w-12 h-12 rounded-full bg-[#dcfce7] grid place-items-center mx-auto mb-4">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path
                d="M5 12l5 5L20 7"
                stroke="#078255"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <h3 className="font-[var(--font-poppins)] font-bold text-[#0d1b2a] text-[18px] mb-2">
            Thanks — we&apos;ll be in touch.
          </h3>
          <p className="font-[var(--font-dm-sans)] text-[14px] text-[#4a5568]">
            A member of the Maxella team will reach out within one business day.
          </p>
        </div>
      ) : (
        <form className="mt-6 flex flex-col gap-4" onSubmit={onSubmit}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="First Name" required>
              <input
                required
                type="text"
                placeholder="Enter your first name"
                className={inputClasses}
              />
            </Field>
            <Field label="Last Name" required>
              <input
                required
                type="text"
                placeholder="Enter your last name"
                className={inputClasses}
              />
            </Field>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Work Email" required>
              <input
                required
                type="email"
                placeholder="Enter your work email"
                className={inputClasses}
              />
            </Field>
            <Field label="Phone Number">
              <input type="tel" placeholder="Enter your phone number" className={inputClasses} />
            </Field>
          </div>

          <Field label="Company Name" required>
            <input
              required
              type="text"
              placeholder="Enter company name"
              className={inputClasses}
            />
          </Field>

          <Field label="Position" required>
            <div className="relative">
              <select required defaultValue="" className={selectClasses}>
                <option value="" disabled>
                  Select position
                </option>
                <option value="founder">Founder / CEO</option>
                <option value="cmo">Head of Marketing / CMO</option>
                <option value="growth">Head of Growth</option>
                <option value="product">Product</option>
                <option value="operations">Operations</option>
                <option value="other">Other</option>
              </select>
              <ChevronDown />
            </div>
          </Field>

          <Field label="How did you hear about us?">
            <div className="relative">
              <select defaultValue="" className={selectClasses}>
                <option value="" disabled>
                  Select
                </option>
                <option value="search">Search engine</option>
                <option value="referral">Referral</option>
                <option value="linkedin">LinkedIn</option>
                <option value="event">Event / conference</option>
                <option value="press">Press / article</option>
                <option value="other">Other</option>
              </select>
              <ChevronDown />
            </div>
          </Field>

          <Field label="What are you hoping to achieve?" required>
            <textarea
              required
              rows={3}
              placeholder="Enter"
              className={`${inputClasses} h-auto py-3 leading-relaxed resize-y`}
            />
          </Field>

          <p className="text-center font-[var(--font-dm-sans)] text-[12px] text-[#64748b] mt-2">
            By continuing, you agree to our{" "}
            <a className="text-[#6b21d4] underline" href="/terms-conditions">
              Terms &amp; Conditions
            </a>{" "}
            and{" "}
            <a className="text-[#6b21d4] underline" href="/privacy-policy">
              Privacy Policy
            </a>
          </p>

          <div className="flex justify-center mt-2">
            <button
              type="submit"
              className="inline-flex items-center justify-center h-[48px] px-[40px] rounded-[6px] bg-[#6d28d9] hover:bg-[#5b21b6] transition text-white font-[var(--font-poppins)] font-semibold text-[15px] md:text-[16px]"
            >
              Contact Sales
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
