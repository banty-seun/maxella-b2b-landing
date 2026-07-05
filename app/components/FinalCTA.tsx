export default function FinalCTA() {
  return (
    <section id="cta" className="bg-[#f8f5ff] py-16 md:py-20 lg:py-[100px]">
      <div className="mx-auto max-w-[1216px] px-6 md:px-10 lg:px-0">
        <div className="relative overflow-hidden rounded-[24px] shadow-card bg-final-cta px-6 sm:px-10 md:px-14 lg:px-20 py-14 md:py-20 lg:py-[100px]">
          <div className="relative z-10 flex flex-col gap-7 max-w-[932px]">
            <h2 className="font-[var(--font-poppins)] font-bold text-white text-[36px] sm:text-[48px] md:text-[58px] lg:text-[68px] leading-[1.1] tracking-cta">
              You know it&apos;s not working.{" "}
              <span className="text-[#dab2f9]">Now you can fix it.</span>
            </h2>
            <p className="font-[var(--font-dm-sans)] font-medium text-white/70 text-[16px] md:text-[20px] leading-[1.6] max-w-[806px]">
              Maxella gives your team full-funnel visibility from first search impression to funded
              customer. See what&apos;s working. Do more of it. Let the system handle the rest.
            </p>
            <a
              href="/contact-sales"
              className="mt-2 inline-flex items-center gap-3 h-[52px] pl-[28px] pr-[10px] rounded-[8px] bg-white hover:bg-white/95 transition text-[#0d1b2a] font-[var(--font-poppins)] font-semibold text-[16px] md:text-[18px] w-fit"
            >
              Contact Sales
              <span className="w-[36px] h-[36px] rounded-full bg-[#6b21d4] grid place-items-center text-white">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 12h14M13 5l7 7-7 7"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
