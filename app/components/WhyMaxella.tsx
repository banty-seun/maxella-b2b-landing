function PillarChip({ n, label }: { n: string; label: string }) {
  return (
    <div className="flex items-center gap-2 mb-5">
      <span className="w-7 h-7 rounded-md bg-white/[0.08] border border-white/[0.12] grid place-items-center text-[11px] font-[var(--font-poppins)] font-bold text-[#a78bfa]">
        {n}
      </span>
      <span className="font-[var(--font-dm-sans)] font-bold uppercase tracking-label text-[11px] text-[#a78bfa]">
        {label}
      </span>
    </div>
  );
}

function FunnelVisual() {
  const steps = [
    { l: "Target", n: "Step 1" },
    { l: "Activate", n: "Step 2" },
    { l: "Convert", n: "Step 3" },
    { l: "Measure", n: "Loop", green: true },
  ];
  return (
    <div className="space-y-2.5">
      {steps.map((s) => (
        <div
          key={s.l}
          className="flex items-center justify-between rounded-[10px] bg-[rgba(139,92,246,0.05)] border border-[rgba(139,92,246,0.2)] py-3 pl-4 pr-4 relative overflow-hidden"
        >
          <span
            className={`absolute left-0 top-2 bottom-2 w-1 rounded-full ${
              s.green
                ? "bg-gradient-to-b from-[#34d399] to-[#10b981]"
                : "bg-gradient-to-b from-[#a78bfa] to-[#6b21d4]"
            }`}
          />
          <span className="font-[var(--font-poppins)] font-semibold text-white text-[14px] pl-2">
            {s.l}
          </span>
          <span
            className={`text-[11px] font-medium font-[var(--font-inter)] ${
              s.green ? "text-[#34d399]" : "text-white/55"
            }`}
          >
            {s.n}
          </span>
        </div>
      ))}
    </div>
  );
}

function HundredVisual() {
  return (
    <div className="text-center py-2">
      <div className="font-[var(--font-poppins)] font-bold leading-none tracking-[-9.6px] text-white">
        <span className="text-[88px] md:text-[120px] lg:text-[150px]">100</span>
        <span className="text-[60px] md:text-[80px] lg:text-[96px] bg-clip-text text-transparent bg-gradient-to-br from-[#a78bfa] to-[#c4b5fd]">
          %
        </span>
      </div>
      <div className="font-[var(--font-dm-sans)] uppercase tracking-[0.6px] text-[11px] text-white/55 mt-2 mb-4">
        Nigerian, by default
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        {["Lagos", "Abuja", "Port Harcourt"].map((c) => (
          <span
            key={c}
            className="inline-flex items-center gap-1.5 px-3 h-7 rounded-full bg-white/[0.05] border border-white/[0.08] text-white/75 text-[11px]"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#34d399]" />
            {c}
          </span>
        ))}
      </div>
    </div>
  );
}

function MetricsVisual() {
  const rows = [
    { k: "Monthly users", v: "+87", suffix: "%", w: "92%" },
    { k: "Impressions", v: "5", suffix: "×", w: "82%" },
    { k: "Top-3 keywords", v: "+200", suffix: "%", w: "76%" },
    { k: "AI sessions/day", v: "3", suffix: "×", w: "60%" },
  ];
  return (
    <div className="space-y-4">
      {rows.map((r) => (
        <div key={r.k}>
          <div className="flex items-baseline justify-between mb-1.5">
            <span className="text-[12px] text-white/55 font-[var(--font-dm-sans)]">{r.k}</span>
            <span className="font-[var(--font-poppins)] font-bold text-white text-[18px]">
              {r.v}
              <span className="text-[#a78bfa]">{r.suffix}</span>
            </span>
          </div>
          <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#6b21d4] via-[#a78bfa] to-[#c4b5fd]"
              style={{ width: r.w }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function WhyMaxella() {
  return (
    <section id="why" className="relative bg-why-section py-20 md:py-28 lg:py-[120px]">
      <div className="mx-auto max-w-[1216px] px-6 md:px-10 lg:px-0">
        <div className="flex flex-col items-center text-center gap-5 mb-14 lg:mb-20">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#a78bfa] shadow-[0_0_12px_rgba(167,139,250,0.7)]" />
            <span className="font-[var(--font-dm-sans)] font-bold uppercase tracking-label text-[12px] md:text-[14px] text-[#a78bfa]">
              Why Maxella
            </span>
          </div>
          <h2 className="font-[var(--font-poppins)] font-bold text-white text-[36px] sm:text-[48px] md:text-[58px] lg:text-[68px] leading-[1.1] tracking-cta max-w-[1000px]">
            Every platform claims to be built for Africa. Ask them to prove it.
          </h2>
          <p className="font-[var(--font-dm-sans)] text-white/50 text-[16px] md:text-[20px] lg:text-[22px] leading-[1.5] max-w-[712px]">
            Maxella is already running on real traffic, real users, and real results — not theory.
            Everything you see is proven in-market.
          </p>
        </div>

        <div className="relative grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-0">
          {/* dividers */}
          <div className="hidden lg:block absolute left-1/3 top-6 bottom-6 w-px divider-vertical" />
          <div className="hidden lg:block absolute left-2/3 top-6 bottom-6 w-px divider-vertical" />

          {/* Pillar 01 */}
          <div className="lg:px-8 flex flex-col gap-6">
            <FunnelVisual />
            <PillarChip n="01" label="Full funnel" />
            <h3 className="font-[var(--font-poppins)] font-bold text-white text-[28px] md:text-[34px] lg:text-[36px] leading-[1.15] tracking-pillar max-w-[329px]">
              Full-funnel <span className="text-[#a78bfa]">ownership.</span>
            </h3>
            <p className="font-[var(--font-dm-sans)] text-white/55 text-[14px] md:text-[15px] leading-[1.7]">
              Most tools own one channel. Maxella owns the entire journey, from the first Nigerian
              search to the funded customer.
            </p>
          </div>

          {/* Pillar 02 */}
          <div className="lg:px-8 flex flex-col gap-6">
            <HundredVisual />
            <PillarChip n="02" label="Built in market" />
            <h3 className="font-[var(--font-poppins)] font-bold text-white text-[28px] md:text-[34px] lg:text-[36px] leading-[1.15] tracking-pillar max-w-[329px]">
              <span className="text-[#a78bfa]">Nigerian-built</span> by default.
            </h3>
            <p className="font-[var(--font-dm-sans)] text-white/55 text-[14px] md:text-[15px] leading-[1.7]">
              KYC, BVN/NIN, NAICOM compliance, Nigerian lender and fund data, not adapted from a
              global tool.
            </p>
          </div>

          {/* Pillar 03 */}
          <div className="lg:px-8 flex flex-col gap-6">
            <MetricsVisual />
            <PillarChip n="03" label="Track record" />
            <h3 className="font-[var(--font-poppins)] font-bold text-white text-[28px] md:text-[34px] lg:text-[36px] leading-[1.15] tracking-pillar max-w-[329px]">
              A <span className="text-[#a78bfa]">live system,</span>
              <br />
              not a promise.
            </h3>
            <p className="font-[var(--font-dm-sans)] text-white/55 text-[14px] md:text-[15px] leading-[1.7]">
              The same infrastructure that grew nairaCompare&apos;s traffic 87% in 12 months.
              Already running. You&apos;re next.
            </p>
          </div>
        </div>

        {/* Bottom row */}
        <div className="mt-16 lg:mt-20 pt-8 border-t border-white/[0.06] flex flex-col items-center gap-5 text-center">
          <p className="font-[var(--font-dm-sans)] text-white/70 text-[15px] md:text-[16px]">
            See what a Maxella deployment looks like for your institution.
          </p>
          <a
            href="/contact-sales"
            className="inline-flex items-center gap-3 h-[48px] pl-[24px] pr-[8px] rounded-[6px] bg-white hover:bg-white/90 transition text-[#0d1b2a] font-[var(--font-poppins)] font-semibold text-[16px]"
          >
            Contact Sales
            <span className="w-[34px] h-[34px] rounded-full bg-[#0d1b2a] grid place-items-center text-white">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
