export default function MarketingAgent() {
  return (
    <section className="relative overflow-hidden bg-marketing-section py-20 md:py-28 lg:py-[100px]">
      <div className="mx-auto max-w-[1216px] px-6 md:px-10 lg:px-0 grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-12 lg:gap-16 items-center">
        {/* Left content */}
        <div className="flex flex-col gap-6 lg:gap-7 max-w-[601px]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#a78bfa]" />
            <span className="font-[var(--font-dm-sans)] font-bold text-[12px] md:text-[14px] text-white/60 tracking-label uppercase">
              The Marketing Agent
            </span>
          </div>
          <h2 className="font-[var(--font-poppins)] font-bold text-white text-[34px] sm:text-[44px] md:text-[54px] lg:text-[60px] leading-[1.07] tracking-display">
            Your marketing team just got
            <br />
            <span className="text-[#34d399]">5× bigger.</span>
            <br />
            Running itself.
          </h2>
          <p className="font-[var(--font-dm-sans)] text-[16px] md:text-[20px] text-[#fafafc] leading-[1.55] max-w-[554px]">
            Brief the agent once. It produces SEO content, email sequences, social cut-downs, sales
            assets and AI chat responses, simultaneously.
          </p>
          <a
            href="/contact-sales"
            className="inline-flex items-center justify-center h-[48px] px-[40px] rounded-[6px] bg-[#6d28d9] hover:bg-[#5b21b6] transition text-white font-[var(--font-poppins)] font-bold text-[16px] leading-none w-fit"
          >
            Contact Sales
          </a>
        </div>

        {/* Right campaign mockup */}
        <div className="relative">
          <div className="absolute -inset-10 bg-[#3b1170]/20 blur-3xl rounded-[28px] -z-0" />
          <div className="relative rounded-[16px] bg-[#0f0c1a] border border-white/[0.08] overflow-hidden shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5)]">
            {/* header */}
            <div className="px-5 py-4 border-b border-white/[0.06] flex items-start justify-between gap-3">
              <div>
                <div className="font-[var(--font-manrope)] font-extrabold text-[#eae1ff] text-[18px] md:text-[22px] leading-tight">
                  Active Campaign
                </div>
                <div className="font-[var(--font-inter)] text-[#afa6c9] text-[10px] md:text-[11px] mt-1">
                  Generated assets for regional financial products.
                </div>
              </div>
              <button className="inline-flex items-center gap-1.5 h-8 px-3 rounded-[9px] bg-[#27223d] text-[#cebdff] font-[var(--font-inter)] font-semibold text-[11px] md:text-[12px] whitespace-nowrap">
                Launch Campaign
                <span aria-hidden>→</span>
              </button>
            </div>

            {/* Brief card */}
            <div className="px-5 py-4 border-b border-white/[0.04]">
              <div className="rounded-md border-l-[3px] border-[#cebdff] bg-white/[0.03] pl-3 pr-3 py-3">
                <div className="font-[var(--font-inter)] uppercase tracking-[0.6px] text-[9px] md:text-[10px] text-[#cebdff] font-semibold mb-1">
                  Campaign Brief
                </div>
                <div className="font-[var(--font-manrope)] font-bold text-white text-[13px] md:text-[15px]">
                  Personal loans campaign – Nigeria
                </div>
              </div>
            </div>

            {/* Bento grid */}
            <div className="p-5 grid grid-cols-2 gap-3">
              <div className="col-span-2 sm:col-span-1 rounded-[10px] bg-white/[0.03] border border-white/[0.06] p-3">
                <div className="flex items-center justify-between mb-2">
                  <div className="font-[var(--font-inter)] uppercase tracking-[0.5px] text-[9px] text-white/40 font-semibold">
                    Performance Projection
                  </div>
                  <span className="px-2 h-4 inline-flex items-center rounded-full text-[8px] font-semibold bg-[rgba(244,191,226,0.1)] text-[#f4bfe2]">
                    High Precision
                  </span>
                </div>
                {/* Sparkline */}
                <svg viewBox="0 0 120 40" className="w-full h-12">
                  <defs>
                    <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.5" />
                      <stop offset="100%" stopColor="#a78bfa" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0 30 L20 26 L40 22 L60 18 L80 12 L100 6 L120 4 L120 40 L0 40 Z"
                    fill="url(#g1)"
                  />
                  <path
                    d="M0 30 L20 26 L40 22 L60 18 L80 12 L100 6 L120 4"
                    fill="none"
                    stroke="#a78bfa"
                    strokeWidth="1.5"
                  />
                </svg>
              </div>
              <div className="col-span-2 sm:col-span-1 rounded-[10px] bg-white/[0.03] border border-white/[0.06] p-3">
                <div className="font-[var(--font-inter)] uppercase tracking-[0.5px] text-[9px] text-white/40 font-semibold mb-2">
                  AI-Optimized Creative
                </div>
                <div className="font-[var(--font-manrope)] font-bold text-white text-[12px] leading-tight">
                  Asset for Instagram & TikTok
                </div>
                <div className="mt-2 h-12 rounded-md bg-gradient-to-tr from-[#6b21d4]/40 to-[#a78bfa]/30" />
              </div>
            </div>

            {/* Footer */}
            <div className="px-5 py-3 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-2 text-[10px] md:text-[11px] font-[var(--font-inter)]">
              <div className="flex items-center gap-2 text-white/60">
                <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e]" />
                <span>Engine Ready</span>
                <span className="opacity-40">·</span>
                <span className="opacity-60">Last updated: 2 mins ago</span>
              </div>
              <div className="flex gap-3 text-white/40">
                <span>Documentation</span>
                <span>API Reference</span>
                <span>Privacy</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
