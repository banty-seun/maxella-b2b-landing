"use client";

import { useEffect, useRef, useState } from "react";

function SalesAgentCard() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr] h-full bg-white">
      <div className="p-8 md:p-10 flex flex-col gap-5">
        <h3 className="font-[var(--font-poppins)] font-bold text-[#0d1b2a] text-[28px] md:text-[36px] lg:text-[40px] leading-[1.15] tracking-card">
          AI Sales Agent
        </h3>
        <p className="font-[var(--font-dm-sans)] text-[#4a5568] text-[15px] md:text-[18px] leading-[1.6]">
          Explains products, qualifies visitors and guides applicants through the process 24/7. For
          institutions where the journey from interest to application is where customers are lost.
        </p>
        <ul className="space-y-3.5 mt-2">
          {[
            "NAICOM-compliant configuration for insurers",
            "Qualifies and routes leads to the right product",
            "Learns the fastest path to application and improves with every conversation",
          ].map((b) => (
            <li key={b} className="flex items-start gap-3">
              <span className="mt-1 w-5 h-5 rounded-full bg-[#ede9fe] grid place-items-center shrink-0">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 12l5 5L20 7"
                    stroke="#6b21d4"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="text-[14px] md:text-[15px] text-[#334155] leading-snug">{b}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="bg-purple-glow-card p-6 md:p-8 flex flex-col gap-4 min-h-[280px]">
        <div className="flex gap-2 mb-1">
          {["WhatsApp", "Web", "Mobile"].map((c) => (
            <span
              key={c}
              className="px-3 h-7 inline-flex items-center rounded-full bg-white/10 text-white/80 text-[11px] font-[var(--font-inter)] font-medium"
            >
              {c}
            </span>
          ))}
        </div>
        <div className="rounded-[18px] bg-[#120a26]/85 border border-white/[0.08] p-4 backdrop-blur-sm">
          <div className="flex items-center gap-2 pb-3 border-b border-white/[0.06] mb-3">
            <span className="w-7 h-7 rounded-full bg-[#6b21d4] grid place-items-center text-white font-bold text-[12px]">
              M
            </span>
            <div>
              <div className="text-white text-[12px] font-[var(--font-inter)] font-semibold">
                Maxella AI
              </div>
              <div className="text-[10px] text-white/40">Online · 24/7</div>
            </div>
          </div>
          <div className="space-y-2.5">
            <div className="ml-auto max-w-[80%] rounded-2xl rounded-tr-md bg-white/10 px-3 py-2 text-[12px] text-white">
              Hi, I need a ₦500k personal loan. What do I qualify for?
            </div>
            <div className="max-w-[88%] rounded-2xl rounded-tl-md bg-[#6b21d4] px-3 py-2 text-[12px] text-white">
              Let me check that for you. Are you salary-earning or self-employed?
            </div>
            <div className="ml-auto max-w-[80%] rounded-2xl rounded-tr-md bg-white/10 px-3 py-2 text-[12px] text-white">
              Salary-earning. I earn ₦400k monthly.
            </div>
            <div className="max-w-[88%] rounded-2xl rounded-tl-md bg-[#6b21d4] px-3 py-2 text-[12px] text-white">
              Great — you qualify for 3 lenders. The best rate is 18% p.a. Want me to walk you
              through the application?
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MarketplaceCard() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr] h-full bg-white">
      <div className="p-8 md:p-10 flex flex-col gap-5">
        <h3 className="font-[var(--font-poppins)] font-bold text-[#0d1b2a] text-[28px] md:text-[36px] lg:text-[40px] leading-[1.15] tracking-card">
          Maxella <span className="block">Marketplace</span>
        </h3>
        <p className="font-[var(--font-dm-sans)] text-[#4a5568] text-[15px] md:text-[18px] leading-[1.6]">
          List your products on Nigeria&apos;s AI-powered financial marketplace. High-intent
          consumers come searching, the Sales Agent recommends your product, explains it, and walks
          them through to application.
        </p>
        <ul className="space-y-3.5 mt-2">
          {[
            "Your products discovered by users already looking for them",
            "AI-driven recommendation and conversion — not just a listing",
          ].map((b) => (
            <li key={b} className="flex items-start gap-3">
              <span className="mt-1 w-5 h-5 rounded-full bg-[#ede9fe] grid place-items-center shrink-0">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 12l5 5L20 7"
                    stroke="#6b21d4"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="text-[14px] md:text-[15px] text-[#334155] leading-snug">{b}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="bg-marketplace-card p-6 md:p-8 flex flex-col gap-3 min-h-[280px]">
        <div className="rounded-2xl bg-white/[0.06] backdrop-blur-sm border border-white/[0.08] p-4">
          <div className="text-[10px] uppercase tracking-[0.6px] text-white/50 font-semibold mb-2 font-[var(--font-inter)]">
            Marketplace Listings
          </div>
          <div className="space-y-2.5">
            {[
              {
                t: "GTBank Quick Loan",
                s: "Up to ₦5M · From 18% p.a.",
                tag: "Personal loan",
              },
              {
                t: "Cowrywise Plus",
                s: "Up to 14% p.a. interest",
                tag: "Savings",
              },
              {
                t: "Leadway Auto",
                s: "Comprehensive cover · ₦25k/yr",
                tag: "Insurance",
              },
            ].map((row) => (
              <div
                key={row.t}
                className="rounded-xl bg-white/[0.04] border border-white/[0.06] p-3 flex items-center justify-between"
              >
                <div>
                  <div className="text-white text-[13px] font-semibold font-[var(--font-inter)]">
                    {row.t}
                  </div>
                  <div className="text-white/55 text-[11px]">{row.s}</div>
                </div>
                <span className="px-2 h-5 inline-flex items-center rounded-full text-[9px] font-semibold bg-white/10 text-white/70">
                  {row.tag}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-xl bg-white/[0.04] border border-white/[0.06] p-3 flex items-center justify-between">
          <div className="text-[11px] text-white/60">Listings indexed by AI</div>
          <div className="text-[12px] font-[var(--font-poppins)] font-bold text-white">2,184</div>
        </div>
      </div>
    </div>
  );
}

function ManagedServicesCard() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr] h-full bg-white">
      <div className="p-8 md:p-10 flex flex-col gap-5">
        <h3 className="font-[var(--font-poppins)] font-bold text-[#0d1b2a] text-[28px] md:text-[36px] lg:text-[40px] leading-[1.15] tracking-card">
          Managed Services
        </h3>
        <p className="font-[var(--font-dm-sans)] text-[#4a5568] text-[15px] md:text-[18px] leading-[1.6]">
          Your outsourced marketing team. We run your campaigns, optimise your funnel and report on
          outcomes using the same platform you&apos;d use yourself.
        </p>
        <ul className="space-y-3.5 mt-2">
          {[
            "Full campaign execution across paid and organic",
            "Monthly A/B testing and conversion optimisation",
            "Reported outcomes every sprint, not activity updates",
            "Deliverables, not retainers",
          ].map((b) => (
            <li key={b} className="flex items-start gap-3">
              <span className="mt-1 w-5 h-5 rounded-full bg-[#ede9fe] grid place-items-center shrink-0">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 12l5 5L20 7"
                    stroke="#6b21d4"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="text-[14px] md:text-[15px] text-[#334155] leading-snug">{b}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="bg-[#e7e2ff] p-6 md:p-8 flex flex-col gap-4 min-h-[280px]">
        <div className="flex items-center justify-between">
          <span className="px-3 h-7 inline-flex items-center rounded-full bg-white text-[#0d1b2a] text-[11px] font-[var(--font-inter)] font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#34d399] mr-1.5" />
            Run by the Maxella team
          </span>
        </div>
        <div className="rounded-2xl bg-white p-4 shadow-card-md">
          <div className="flex items-center justify-between mb-3">
            <div>
              <div className="text-[11px] uppercase tracking-[0.6px] text-[#6b21d4] font-semibold">
                Monthly report · April
              </div>
              <div className="font-[var(--font-poppins)] font-bold text-[#0d1b2a] text-[15px]">
                Growth sprint #04
              </div>
            </div>
            <span className="px-2 h-5 inline-flex items-center rounded-full text-[10px] font-semibold bg-[#c4b5fd] text-[#4c1d95]">
              Delivered
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2.5">
            {[
              { v: "2,847", k: "Qualified applications", trend: "↑ 31%", color: "#059669" },
              { v: "₦1,280", k: "CPL", trend: "↓ 22%", color: "#059669" },
              { v: "8.4%", k: "Conversion", trend: "↑ 2.1pts", color: "#059669" },
            ].map((s) => (
              <div key={s.k} className="rounded-md bg-[#f8f5ff] p-2.5">
                <div className="font-[var(--font-poppins)] font-bold text-[#0d1b2a] text-[15px]">
                  {s.v}
                </div>
                <div className="text-[9px] text-[#64748b]">{s.k}</div>
                <div className="text-[10px] font-semibold mt-0.5" style={{ color: s.color }}>
                  {s.trend}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-2xl bg-white p-4 shadow-card-md">
          <div className="text-[11px] uppercase tracking-[0.6px] text-[#475569] font-semibold mb-2.5">
            Pipeline
          </div>
          <div className="flex items-center gap-1.5">
            {[
              { l: "Audit", c: "#34d399" },
              { l: "Launch", c: "#34d399" },
              { l: "Test", c: "#6b21d4" },
              { l: "Report", c: "#cbd5e1" },
              { l: "May", c: "#cbd5e1" },
            ].map((step, i) => (
              <div key={step.l} className="flex items-center gap-1.5 flex-1">
                <span className="w-2 h-2 rounded-full" style={{ background: step.c }} />
                <span className="text-[10px] text-[#475569] font-medium truncate">{step.l}</span>
                {i < 4 && <span className="flex-1 h-px bg-[#e2e8f0]" />}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const cards = [
  { id: "sales", node: <SalesAgentCard /> },
  { id: "marketplace", node: <MarketplaceCard /> },
  { id: "managed", node: <ManagedServicesCard /> },
];

export default function Products() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(0);

  const scrollByCard = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const cardWidth = el.clientWidth * 0.9;
    el.scrollBy({ left: dir * cardWidth, behavior: "smooth" });
  };

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const onScroll = () => {
      const w = el.clientWidth;
      const idx = Math.min(cards.length - 1, Math.max(0, Math.round(el.scrollLeft / (w * 0.9))));
      setActive(idx);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="products" className="bg-[#f8f5ff] py-20 md:py-28 lg:py-[100px]">
      <div className="mx-auto max-w-[1328px] px-6 md:px-10 lg:px-14">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-10 lg:mb-14">
          <div className="flex flex-col gap-4 max-w-[601px]">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#a78bfa]" />
              <span className="font-[var(--font-dm-sans)] font-bold uppercase tracking-label text-[12px] md:text-[14px] text-[#0d1b2a]">
                Products & Solutions
              </span>
            </div>
            <h2 className="font-[var(--font-poppins)] font-bold text-[#0d1b2a] text-[34px] sm:text-[44px] md:text-[54px] lg:text-[60px] leading-[1.1] tracking-display">
              Build on the core.
              <br />
              Add what you need.
            </h2>
            <p className="font-[var(--font-dm-sans)] text-[15px] md:text-[16px] text-[#4a5568] leading-[1.65] max-w-[554px]">
              The Marketing Agent is the foundation. These expand what&apos;s possible as you grow.
            </p>
          </div>
          <div className="flex gap-3">
            <button
              aria-label="Previous"
              onClick={() => scrollByCard(-1)}
              className="w-11 h-11 rounded-full border border-[rgba(13,27,42,0.2)] bg-white/30 hover:bg-white text-[#0d1b2a] grid place-items-center transition"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              aria-label="Next"
              onClick={() => scrollByCard(1)}
              className="w-11 h-11 rounded-full bg-[#f7f5ff] border border-[#6d28d9] text-[#6d28d9] grid place-items-center hover:bg-[#6d28d9] hover:text-white transition"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>

        {/* Carousel */}
        <div
          ref={trackRef}
          className="no-scrollbar flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 -mx-6 md:-mx-10 lg:-mx-14 px-6 md:px-10 lg:px-14"
        >
          {cards.map((c) => (
            <article
              key={c.id}
              className="snap-start shrink-0 w-[88%] sm:w-[78%] md:w-[78%] lg:w-[68%] rounded-[24px] overflow-hidden shadow-card bg-white"
              style={{ minHeight: 480 }}
            >
              {c.node}
            </article>
          ))}
        </div>

        {/* Pagination */}
        <div className="mt-8 flex items-center gap-4">
          <div className="font-[var(--font-poppins)] text-[13px] text-[#0d1b2a]">
            <span className="font-semibold">
              {String(active + 1).padStart(2, "0")}
            </span>
            <span className="text-[#718096] font-normal"> of </span>
            <span className="font-semibold">{String(cards.length).padStart(2, "0")}</span>
          </div>
          <div className="flex-1 max-w-[300px] h-1 rounded-full bg-[#e7e2ff] overflow-hidden">
            <div
              className="h-full bg-[#6b21d4] transition-all duration-500"
              style={{ width: `${((active + 1) / cards.length) * 100}%` }}
            />
          </div>
          <span className="text-[12px] text-[#718096]">Scroll for more</span>
        </div>
      </div>
    </section>
  );
}
