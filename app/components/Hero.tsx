import DashboardMockup from "./DashboardMockup";

export default function Hero() {
  return (
    <section className="relative pt-[140px] md:pt-[158px] bg-[#f8f5ff]">
      <div className="mx-auto max-w-[1216px] px-6 md:px-10 lg:px-0">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-4">
            <h1 className="font-[var(--font-poppins)] font-bold text-[#0f172a] text-[40px] sm:text-[52px] md:text-[64px] lg:text-[68px] leading-[1.06] tracking-hero max-w-[1025px]">
              Your competitors are already using AI to acquire{" "}
              <span className="text-[#6b21d4]">customer.</span>
            </h1>
            <p className="font-[var(--font-dm-sans)] text-[#334155] text-[17px] md:text-[20px] lg:text-[22px] leading-[1.6] max-w-[771px]">
              Most just haven&apos;t told you yet. Give your institution the AI that handles
              targeting, content, conversion and analytics, as one connected system.
              <br className="hidden md:block" /> No agency. No ramp-up. No separate tools.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <a
              href="/contact-sales"
              className="inline-flex items-center justify-center h-[48px] px-[40px] rounded-[6px] bg-[#6d28d9] hover:bg-[#5b21b6] transition text-white font-[var(--font-poppins)] font-bold text-[16px] leading-none w-fit"
            >
              Contact Sales
            </a>
            <p className="font-[var(--font-dm-sans)] text-[16px] text-[rgba(13,27,42,0.4)] leading-6">
              No setup cost. No procurement committee.
            </p>
          </div>
        </div>
      </div>

      {/* Dashboard mockup */}
      <div className="mt-12 md:mt-20 lg:mt-[80px]">
        <DashboardMockup />
      </div>
    </section>
  );
}
