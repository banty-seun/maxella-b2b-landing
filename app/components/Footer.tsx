"use client";

export default function Footer() {
  return (
    <footer className="bg-[#0d1b2a] text-white">
      <div className="mx-auto max-w-[1216px] px-6 md:px-10 lg:px-0 pt-16 md:pt-20 lg:pt-[60px] pb-10">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr_1fr] gap-12 md:gap-16">
          {/* Newsletter */}
          <div className="max-w-[320px] flex flex-col gap-4">
            <div className="font-[var(--font-dm-sans)] font-medium uppercase tracking-[0.6px] text-[12px] bg-clip-text text-transparent bg-gradient-to-r from-[#a78bfa] to-[#ec4899]">
              Marketing moves faster
            </div>
            <h3 className="font-[var(--font-poppins)] font-semibold text-white text-[20px] md:text-[22px] leading-[1.25] tracking-[-0.44px]">
              We&apos;ll keep you up to date with the latest.
            </h3>
            <p className="text-[13px] text-white/50 leading-[1.55]">
              Enter your business email below to receive product updates from Maxella. Please refer
              to our{" "}
              <a className="underline text-white/85" href="/privacy-policy">
                privacy policy
              </a>{" "}
              for details.
            </p>
            <form
              className="flex items-center border-b border-white/20 pb-2"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 bg-transparent outline-none text-white placeholder-white/35 text-[14px] py-2"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="text-white/60 hover:text-white"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 12h14M13 5l7 7-7 7"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </form>
          </div>

          {/* Company */}
          <div className="md:pl-10">
            <h4 className="font-[var(--font-poppins)] font-medium text-white/45 text-[13px] mb-4">
              Company
            </h4>
            <ul className="space-y-3 text-[14px]">
              <li>
                <a className="text-white hover:text-white/80" href="#">
                  Book a Demo
                </a>
              </li>
              <li>
                <a className="text-white hover:text-white/80" href="#">
                  About
                </a>
              </li>
              <li>
                <a className="text-white hover:text-white/80" href="#">
                  Careers
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-[var(--font-poppins)] font-medium text-white/45 text-[13px] mb-4">
              Legal
            </h4>
            <ul className="space-y-3 text-[14px]">
              <li>
                <a className="text-white hover:text-white/80" href="/terms-conditions">
                  Terms &amp; Conditions
                </a>
              </li>
              <li>
                <a className="text-white hover:text-white/80" href="/privacy-policy">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 md:mt-16 pt-6 border-t border-white/[0.08] flex flex-col-reverse md:flex-row md:items-center md:justify-between gap-4">
          <p className="text-[13px] text-white/40">
            © 2026 Maxella AI. All rights reserved.
          </p>
          <div className="font-[var(--font-poppins)] font-bold text-white text-[18px] tracking-[-0.54px]">
            Maxella
          </div>
        </div>
      </div>
    </footer>
  );
}
