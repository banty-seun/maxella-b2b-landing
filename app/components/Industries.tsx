function ChipRow({ items, dark }: { items: string[]; dark?: boolean }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((it) => (
        <span
          key={it}
          className={`px-3 h-8 inline-flex items-center rounded-full text-[12px] md:text-[13px] font-[var(--font-dm-sans)] font-medium ${
            dark
              ? "bg-white/[0.08] border border-white/[0.12] text-white/65"
              : "bg-white border border-[rgba(13,27,42,0.08)] text-[#0d1b2a]"
          }`}
        >
          {it}
        </span>
      ))}
    </div>
  );
}

export default function Industries() {
  return (
    <section id="who" className="bg-white py-20 md:py-28 lg:py-[100px]">
      <div className="mx-auto max-w-[1216px] px-6 md:px-10 lg:px-0">
        <div className="flex flex-col gap-5 mb-12 lg:mb-16">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#a78bfa]" />
            <span className="font-[var(--font-dm-sans)] font-bold uppercase tracking-label text-[12px] md:text-[14px] text-[#0d1b2a]">
              Who Maxella Is For
            </span>
          </div>
          <h2 className="font-[var(--font-poppins)] font-bold text-[#0d1b2a] text-[34px] sm:text-[44px] md:text-[54px] lg:text-[60px] leading-[1.1] tracking-display max-w-[882px]">
            Different institution. Different constraint. Same platform.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-14">
          {/* For SMEs */}
          <div className="rounded-[20px] bg-[#f8f7ff] border border-[rgba(13,27,42,0.08)] p-7 md:p-10 flex flex-col gap-5">
            <div className="font-[var(--font-poppins)] font-semibold uppercase tracking-[0.78px] text-[12px] md:text-[13px] text-[#6b21d4]">
              Do More With Less
            </div>
            <h3 className="font-[var(--font-poppins)] font-bold text-[#0d1b2a] text-[28px] md:text-[34px] lg:text-[40px] leading-[1.15] tracking-card">
              For SMEs
            </h3>
            <p className="font-[var(--font-dm-sans)] text-[#4a5568] text-[14px] md:text-[16px] leading-[1.7]">
              Agencies are expensive and rarely accountable. You need content that compounds, leads
              that are pre-qualified, and attribution that tells you what&apos;s working, without
              hiring a team of six. Start in 30 days. No setup cost.
            </p>
            <ChipRow
              items={[
                "Fintechs",
                "Microfinance banks",
                "Digital lenders",
                "Mid-sized insurers",
                "Crypto & FX platforms",
              ]}
            />
            <a
              href="/contact-sales"
              className="mt-3 inline-flex items-center justify-center gap-2 h-[45px] w-[180px] rounded-[10px] bg-[#6b21d4] hover:bg-[#5b21b6] transition text-white font-[var(--font-poppins)] font-semibold text-[14px]"
            >
              Contact Sales <span aria-hidden>→</span>
            </a>
          </div>

          {/* For Enterprise */}
          <div className="rounded-[20px] bg-[#0d1b2a] p-7 md:p-10 flex flex-col gap-5">
            <div className="font-[var(--font-poppins)] font-semibold uppercase tracking-[0.78px] text-[12px] md:text-[13px] text-[#8b5cf6]">
              Move Faster Than Your Internal Teams
            </div>
            <h3 className="font-[var(--font-poppins)] font-bold text-white text-[28px] md:text-[34px] lg:text-[40px] leading-[1.15] tracking-card">
              For Enterprise
            </h3>
            <p className="font-[var(--font-dm-sans)] text-white/60 text-[14px] md:text-[16px] leading-[1.7]">
              Fintechs are outperforming you digitally on smaller budgets. Your internal teams move
              slowly. Agencies don&apos;t understand the Nigerian market. You need production
              velocity, without adding headcount or waiting six months to see results.
            </p>
            <ChipRow
              items={[
                "Tier-1 banks",
                "Major insurers",
                "Investment platforms",
                "Pension funds",
                "Asset managers",
              ]}
              dark
            />
            <a
              href="/contact-sales"
              className="mt-3 inline-flex items-center justify-center gap-2 h-[45px] w-[180px] rounded-[10px] bg-white hover:bg-white/90 transition text-[#0d1b2a] font-[var(--font-poppins)] font-semibold text-[14px]"
            >
              Contact Sales <span aria-hidden>→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
