import ContactSalesForm from "./ContactSalesForm";

export const metadata = {
  title: "Contact Sales — Maxella",
  description:
    "No setup cost. No procurement committee. See what Maxella does for your institution before you commit to anything.",
};

export default function ContactSalesPage() {
  return (
    <main className="min-h-screen bg-[#f8f5ff] flex flex-col">
      {/* Top bar */}
      <header className="h-[78px] bg-white border-b border-[rgba(13,27,42,0.06)] flex items-center">
        <div className="mx-auto w-full max-w-[1216px] px-6 md:px-10 lg:px-0">
          <a
            href="/"
            className="font-[var(--font-poppins)] font-bold text-[20px] tracking-[-0.4px] text-[#0d1b2a]"
            aria-label="Maxella — back to home"
          >
            Maxella
          </a>
        </div>
      </header>

      {/* Body */}
      <section className="flex-1 py-10 md:py-14 lg:py-20">
        <div className="mx-auto w-full max-w-[1216px] px-6 md:px-10 lg:px-0">
          <a
            href="/"
            className="inline-flex items-center gap-2 text-[#6b21d4] font-[var(--font-dm-sans)] font-medium text-[14px] md:text-[15px] mb-10 lg:mb-16 hover:opacity-80 transition"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path
                d="M19 12H5M12 19l-7-7 7-7"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Back to home
          </a>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_540px] gap-12 lg:gap-16 items-start">
            {/* Left copy */}
            <div className="lg:pt-10">
              <h1 className="font-[var(--font-poppins)] font-bold text-[#0d1b2a] text-[44px] sm:text-[60px] md:text-[80px] lg:text-[96px] leading-[1.0] tracking-[-2px]">
                Start your <span className="text-[#6b21d4]">30-</span>
                <br />
                <span className="text-[#6b21d4]">days</span> pilot.
              </h1>
              <p className="mt-6 max-w-[480px] font-[var(--font-dm-sans)] text-[#334155] text-[16px] md:text-[18px] leading-[1.65]">
                No setup cost. No procurement committee. See what Maxella does for your institution
                before you commit to anything.
              </p>
            </div>

            {/* Form card */}
            <ContactSalesForm />
          </div>
        </div>
      </section>
    </main>
  );
}
