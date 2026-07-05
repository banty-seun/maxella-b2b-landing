// Marketing-Agent dashboard mockup, recreated in HTML/CSS for pixel-perfect fidelity.

const navItems = [
  { label: "Marketing Agent", active: true, icon: "agent" },
  { label: "Analytics", icon: "analytics" },
  { label: "Keyword Research", icon: "search" },
  { label: "Briefs", icon: "briefs" },
  { label: "AI Sales Agent", icon: "sales" },
  { label: "Marketplace", icon: "market" },
  { label: "Settings", icon: "settings" },
];

const stats = [
  { label: "MONTHLY USERS", value: "609k", trend: "↑ 87% growth", trendColor: "#34d399" },
  { label: "IMPRESSIONS", value: "7.4M", trend: "↑ 5× in 12 months", trendColor: "#34d399" },
  { label: "TOP-3 KEYWORDS", value: "850+", trend: "↑ from 365", trendColor: "#34d399" },
  { label: "AI SESSIONS/DAY", value: "390", trend: "↑ 3× in 90 days", trendColor: "#34d399" },
];

const rows = [
  {
    title: "Best personal loans in Lagos 2026",
    chip: { label: "SEO", bg: "rgba(107,33,212,0.2)", color: "#a78bfa" },
    rank: "#1",
    traffic: "12,400/mo",
  },
  {
    title: "Compare savings accounts Nigeria",
    chip: { label: "SEO", bg: "rgba(107,33,212,0.2)", color: "#a78bfa" },
    rank: "#2",
    traffic: "8,200/mo",
  },
  {
    title: "Diaspora remittance guide Q2",
    chip: { label: "Email", bg: "rgba(14,165,233,0.15)", color: "#7dd3fc" },
    rank: "—",
    traffic: "42% open rate",
  },
  {
    title: "Motor insurance comparison Lagos",
    chip: { label: "Social", bg: "rgba(236,72,153,0.15)", color: "#f9a8d4" },
    rank: "#4",
    traffic: "6,100/mo",
  },
  {
    title: "FX rates today — dollar to naira",
    chip: { label: "AI Agent", bg: "rgba(245,158,11,0.15)", color: "#fcd34d" },
    rank: "#1",
    traffic: "18,900/mo",
  },
];

function Icon({ name }: { name: string }) {
  const stroke = "currentColor";
  const props = {
    width: 14,
    height: 14,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke,
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  switch (name) {
    case "agent":
      return (
        <svg {...props}>
          <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
        </svg>
      );
    case "analytics":
      return (
        <svg {...props}>
          <path d="M3 3v18h18M7 14l4-4 4 4 6-6" />
        </svg>
      );
    case "search":
      return (
        <svg {...props}>
          <circle cx="11" cy="11" r="7" />
          <path d="M21 21l-4.35-4.35" />
        </svg>
      );
    case "briefs":
      return (
        <svg {...props}>
          <rect x="4" y="3" width="16" height="18" rx="2" />
          <path d="M8 8h8M8 12h8M8 16h5" />
        </svg>
      );
    case "sales":
      return (
        <svg {...props}>
          <path d="M21 11.5a8.5 8.5 0 0 1-12.83 7.34L3 21l2.16-5.17A8.5 8.5 0 1 1 21 11.5z" />
        </svg>
      );
    case "market":
      return (
        <svg {...props}>
          <path d="M3 9l1-5h16l1 5M5 9v11h14V9M9 13h6" />
        </svg>
      );
    case "settings":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.6.24 1.51 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>
      );
    default:
      return null;
  }
}

export default function DashboardMockup() {
  return (
    <div className="mx-auto w-full max-w-[1440px] overflow-hidden">
      <div className="mx-2 sm:mx-6 md:mx-10 lg:mx-0 rounded-2xl lg:rounded-none bg-[#120d1f] overflow-hidden">
        {/* Browser bar */}
        <div className="flex items-center gap-3 px-4 md:px-6 py-3 border-b border-white/5 bg-[#0e0b1a]">
          <div className="flex gap-2">
            <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
            <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
            <span className="w-3 h-3 rounded-full bg-[#28c840]" />
          </div>
          <div className="hidden md:flex flex-1 mx-4 max-w-[460px] h-7 rounded-[6px] bg-white/5 border border-white/5 items-center justify-center text-[12px] text-white/40 font-[var(--font-inter)]">
            <span className="opacity-60 mr-1">app.maxella.ai</span>
            <span>· Marketing Agent</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[246px_1fr]">
          {/* Sidebar */}
          <aside className="hidden md:flex flex-col gap-1 bg-[#0e0b1a] border-r border-white/5 p-3 min-h-[480px]">
            <div className="flex items-center gap-2 px-3 py-3 mb-2">
              <span className="w-7 h-7 rounded-md bg-[#6b21d4] grid place-items-center text-white font-[var(--font-poppins)] font-bold text-[14px]">
                M
              </span>
              <span className="font-[var(--font-poppins)] font-bold text-white/90 text-[14px]">
                Maxella
              </span>
            </div>
            {navItems.map((item) => (
              <button
                key={item.label}
                className={`relative flex items-center gap-2 px-3 h-[40px] rounded-md text-[12px] font-[var(--font-inter)] font-medium ${
                  item.active
                    ? "bg-[#6b21d4]/30 text-white"
                    : "text-white/55 hover:bg-white/5"
                }`}
              >
                {item.active && (
                  <span className="absolute right-0 top-1.5 bottom-1.5 w-[2px] bg-[#6b21d4] rounded" />
                )}
                <Icon name={item.icon} />
                <span>{item.label}</span>
              </button>
            ))}
          </aside>

          {/* Main */}
          <div className="p-4 sm:p-6 md:p-7">
            {/* Header */}
            <div className="flex items-center justify-between gap-3 mb-5">
              <div className="font-[var(--font-poppins)] font-semibold text-white/90 text-[14px] sm:text-[16px]">
                Content Performance · <span className="text-white/50 font-medium">Q2 2026</span>
              </div>
              <span className="inline-flex items-center gap-1 px-3 h-6 rounded-full bg-[#6b21d4]/20 text-[#a78bfa] text-[11px] font-[var(--font-inter)] font-semibold">
                ↑ 87% vs last period
              </span>
            </div>

            {/* Stat cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-3 sm:p-4"
                >
                  <div className="text-[10px] sm:text-[11px] font-[var(--font-inter)] font-semibold text-white/30 tracking-[0.5px] mb-1.5">
                    {s.label}
                  </div>
                  <div className="font-[var(--font-poppins)] font-bold text-white text-[20px] sm:text-[24px] leading-none mb-1">
                    {s.value}
                  </div>
                  <div className="text-[10px] sm:text-[11px] font-medium" style={{ color: s.trendColor }}>
                    {s.trend}
                  </div>
                </div>
              ))}
            </div>

            {/* Table */}
            <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] overflow-hidden">
              <div className="grid grid-cols-[1.6fr_0.6fr_0.4fr_0.6fr] sm:grid-cols-[2fr_0.7fr_0.5fr_0.8fr] px-4 py-3 text-[10px] sm:text-[11px] font-[var(--font-inter)] font-semibold uppercase tracking-[0.6px] text-white/20 border-b border-white/5">
                <div>Brief / Content</div>
                <div>Channel</div>
                <div>Rank</div>
                <div className="text-right sm:text-left">Traffic</div>
              </div>
              {rows.map((r) => (
                <div
                  key={r.title}
                  className="grid grid-cols-[1.6fr_0.6fr_0.4fr_0.6fr] sm:grid-cols-[2fr_0.7fr_0.5fr_0.8fr] px-4 py-3 text-[12px] sm:text-[13px] items-center border-b border-white/[0.04] last:border-b-0"
                >
                  <div className="text-white/80 font-[var(--font-inter)] font-medium pr-2 truncate">
                    {r.title}
                  </div>
                  <div>
                    <span
                      className="inline-flex items-center px-2 h-5 rounded-full text-[10px] font-semibold"
                      style={{ background: r.chip.bg, color: r.chip.color }}
                    >
                      {r.chip.label}
                    </span>
                  </div>
                  <div className="text-white/70 font-mono text-[12px]">{r.rank}</div>
                  <div className="text-white/60 text-right sm:text-left">{r.traffic}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
