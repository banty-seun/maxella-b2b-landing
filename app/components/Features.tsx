/* The 4 alternating feature blocks on white. */

type Theme = "purple" | "green";

function NumberChip({ n, theme }: { n: string; theme: Theme }) {
  const bg = theme === "purple" ? "bg-[#e7e2ff]" : "bg-[#dcfce7]";
  const fg = theme === "purple" ? "text-[#6b21d4]" : "text-[#078255]";
  return (
    <div className={`w-12 h-12 rounded-lg grid place-items-center ${bg}`}>
      <span className={`font-[var(--font-poppins)] font-bold text-[20px] ${fg}`}>{n}</span>
    </div>
  );
}

function Eyebrow({ text, theme }: { text: string; theme: Theme }) {
  const color = theme === "purple" ? "text-[#6b21d4]" : "text-[#0d9966]";
  return (
    <div
      className={`font-[var(--font-dm-sans)] font-semibold uppercase tracking-[0.6px] text-[13px] md:text-[14px] ${color}`}
    >
      {text}
    </div>
  );
}

function KeywordCard() {
  const items = [
    { label: "HIGH INTENT RATIO", value: "68.4%", note: "+4.2% from last month" },
    { label: "UNTAPPED CAPACITY", value: "14.2k", note: "Potential organic visits/mo" },
    { label: "AVG. DIFFICULTY", value: "32", note: "Low-mid range" },
    { label: "QUERIES TRACKED", value: "1,240", note: "Across all locales" },
  ];
  return (
    <div className="w-full rounded-[14px] bg-[#0f0c1a] p-5 md:p-6 border border-white/[0.06]">
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="font-[var(--font-manrope)] font-extrabold text-white text-[15px] md:text-[17px]">
            Keyword Intelligence
          </div>
          <div className="font-[var(--font-inter)] text-white/50 text-[10px] md:text-[11px] mt-1">
            Deep analysis · 1,240 target queries
          </div>
        </div>
        <div className="flex gap-2">
          <button className="h-7 px-2.5 rounded-md bg-white/5 text-white/70 text-[10px] font-[var(--font-inter)] font-medium">
            Filters
          </button>
          <button className="h-7 px-2.5 rounded-md bg-gradient-to-r from-[#34d399]/30 to-[#6b21d4]/40 text-white text-[10px] font-[var(--font-inter)] font-semibold">
            Track New
          </button>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2.5">
        {items.map((it) => (
          <div
            key={it.label}
            className="rounded-[10px] bg-white/[0.03] border border-white/[0.06] p-3"
          >
            <div className="text-[9px] md:text-[10px] uppercase tracking-[0.5px] text-white/40 font-[var(--font-inter)] font-semibold">
              {it.label}
            </div>
            <div className="mt-1 font-[var(--font-poppins)] font-bold text-white text-[18px] md:text-[22px]">
              {it.value}
            </div>
            <div className="text-[10px] text-white/45 mt-0.5">{it.note}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function KnowledgeCard() {
  const tags = ["Brand voice", "Product catalog", "Compliance rules", "Audience archetypes"];
  return (
    <div className="w-full rounded-[14px] bg-white border border-[rgba(13,27,42,0.06)] shadow-card-md p-5 md:p-6">
      <div className="flex items-center gap-2 mb-3">
        <span className="w-2 h-2 rounded-full bg-[#0d9966]" />
        <span className="font-[var(--font-dm-sans)] font-semibold text-[#0d9966] text-[11px] uppercase tracking-[0.6px]">
          Knowledge base · loaded
        </span>
      </div>
      <div className="font-[var(--font-poppins)] font-bold text-[#0d1b2a] text-[18px] mb-2">
        Pre-briefed on your business
      </div>
      <p className="font-[var(--font-dm-sans)] text-[13px] text-[#4a5568] leading-snug mb-4">
        Every output already understands your products, voice and constraints — no onboarding loop.
      </p>
      <div className="flex flex-wrap gap-2">
        {tags.map((t) => (
          <span
            key={t}
            className="px-2.5 h-7 inline-flex items-center rounded-full text-[12px] font-medium bg-[#dcfce7] text-[#078255]"
          >
            {t}
          </span>
        ))}
      </div>
      <div className="mt-5 grid grid-cols-3 gap-2">
        {[
          { k: "Briefs absorbed", v: "248" },
          { k: "Outputs / week", v: "120+" },
          { k: "Approval rate", v: "94%" },
        ].map((s) => (
          <div key={s.k} className="rounded-md bg-[#f8fafc] p-2.5">
            <div className="font-[var(--font-poppins)] font-bold text-[#0d1b2a] text-[16px]">
              {s.v}
            </div>
            <div className="text-[10px] text-[#64748b] uppercase tracking-[0.4px]">{s.k}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CampaignsCard() {
  const items = [
    {
      tag: "SEO Article",
      dot: "#c4b5fd",
      title: "Best High-Yield Savings Accounts in Nigeria 2024",
      sub: '2,400 words · 12 keywords · Optimized for "savings account nigeria"',
    },
    {
      tag: "Email Campaign",
      dot: "#fcd34d",
      title: "Grow Your Naira Faster with Our Savings Plan",
      sub: "Subject: Unlock 12% p.a. on your savings",
    },
    {
      tag: "Instagram",
      dot: "#f9a8d4",
      title: "Your money should work harder than you do.",
      sub: "Start saving smarter today.",
    },
    {
      tag: "Sales Note",
      dot: "#7dd3fc",
      title: 'Objection: "I\'m afraid my money isn\'t safe."',
      sub: "Counter: CBN-insured up to ₦500K.",
    },
  ];
  return (
    <div className="w-full rounded-[16px] bg-[#f8f5ff] border border-[rgba(107,33,212,0.06)] p-5 md:p-6">
      <div className="flex items-center justify-between mb-3">
        <div className="text-[10px] md:text-[11px] uppercase tracking-[0.6px] text-[#6b21d4] font-[var(--font-dm-sans)] font-semibold">
          Campaigns / Personal Banking
        </div>
        <div className="flex gap-2">
          <button className="h-7 px-3 rounded-md border border-[rgba(13,27,42,0.08)] text-[#0d1b2a] text-[11px] font-[var(--font-poppins)] font-semibold">
            Preview
          </button>
          <button className="h-7 px-3 rounded-md bg-[#6b21d4] text-white text-[11px] font-[var(--font-poppins)] font-semibold">
            Publish
          </button>
        </div>
      </div>
      <div className="flex items-center justify-between mb-1">
        <h4 className="font-[var(--font-poppins)] font-bold text-[#0d1b2a] text-[18px] md:text-[20px]">
          Save &amp; Invest Q1 Push
        </h4>
        <span className="text-[10px] uppercase tracking-[0.6px] font-semibold text-[#6b21d4] bg-[#e7e2ff] rounded-full px-2 py-0.5">
          Draft
        </span>
      </div>
      <p className="text-[12px] text-[#64748b] mb-4">
        Target: Users 25-40, Lagos/Abuja, with savings &lt; ₦500K
      </p>
      <div className="space-y-2.5">
        {items.map((it) => (
          <div
            key={it.tag}
            className="rounded-[10px] bg-white border border-[rgba(13,27,42,0.05)] p-3"
          >
            <div className="flex items-center gap-2 mb-1">
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: it.dot }}
              />
              <span className="text-[10px] uppercase tracking-[0.5px] font-semibold text-[#475569]">
                {it.tag}
              </span>
            </div>
            <div className="font-[var(--font-poppins)] font-semibold text-[#0d1b2a] text-[13px]">
              {it.title}
            </div>
            <div className="text-[11px] text-[#64748b] mt-0.5">{it.sub}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AttributionCard() {
  return (
    <div className="w-full rounded-[14px] bg-[#0f0c1a] border border-white/[0.06] p-5 md:p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="font-[var(--font-manrope)] font-extrabold text-white text-[15px] md:text-[17px]">
            Attribution view
          </div>
          <div className="font-[var(--font-inter)] text-white/50 text-[10px] mt-1">
            GA4 + Search Console unified · last 30 days
          </div>
        </div>
        <span className="px-2 h-5 inline-flex items-center rounded-full text-[10px] font-semibold bg-[rgba(52,211,153,0.15)] text-[#34d399]">
          CPA -22%
        </span>
      </div>
      <svg viewBox="0 0 320 120" className="w-full h-32">
        <defs>
          <linearGradient id="ag" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#34d399" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#34d399" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="ag2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#a78bfa" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0 90 L40 80 L80 78 L120 60 L160 50 L200 40 L240 32 L280 28 L320 18 L320 120 L0 120 Z"
          fill="url(#ag)"
        />
        <path
          d="M0 90 L40 80 L80 78 L120 60 L160 50 L200 40 L240 32 L280 28 L320 18"
          stroke="#34d399"
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M0 100 L40 96 L80 92 L120 86 L160 80 L200 72 L240 66 L280 60 L320 54"
          stroke="#a78bfa"
          strokeWidth="1.5"
          fill="url(#ag2)"
        />
      </svg>
      <div className="grid grid-cols-3 gap-2 mt-4">
        {[
          { k: "Conversions", v: "1,284" },
          { k: "CPA", v: "₦1,180" },
          { k: "Sessions", v: "92.4k" },
        ].map((s) => (
          <div
            key={s.k}
            className="rounded-md bg-white/[0.03] border border-white/[0.05] p-2.5"
          >
            <div className="font-[var(--font-poppins)] font-bold text-white text-[15px]">
              {s.v}
            </div>
            <div className="text-[9px] text-white/40 uppercase tracking-[0.4px]">{s.k}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

interface BlockProps {
  number: string;
  theme: Theme;
  eyebrow: string;
  headline: React.ReactNode;
  body: string;
  cta?: string;
  visual: React.ReactNode;
  reverse?: boolean;
}

function Block({ number, theme, eyebrow, headline, body, cta, visual, reverse }: BlockProps) {
  return (
    <div
      className={`grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center ${
        reverse ? "lg:[&>*:first-child]:order-2" : ""
      }`}
    >
      <div className="flex flex-col gap-5">
        <div className="flex items-center gap-3">
          <NumberChip n={number} theme={theme} />
          <Eyebrow text={eyebrow} theme={theme} />
        </div>
        <h3 className="font-[var(--font-poppins)] font-bold text-[#0d1b2a] text-[28px] sm:text-[34px] md:text-[40px] lg:text-[42px] leading-[1.18] tracking-block max-w-[597px]">
          {headline}
        </h3>
        <p className="font-[var(--font-dm-sans)] text-[15px] md:text-[16px] text-[#4a5568] leading-[1.7] max-w-[605px]">
          {body}
        </p>
        {cta && (
          <a
            href="/contact-sales"
            className="mt-2 inline-flex items-center justify-center h-[48px] px-[40px] rounded-[6px] bg-[#6d28d9] hover:bg-[#5b21b6] transition text-white font-[var(--font-poppins)] font-bold text-[16px] leading-none w-fit"
          >
            {cta}
          </a>
        )}
      </div>
      <div>{visual}</div>
    </div>
  );
}

export default function Features() {
  return (
    <section className="bg-white py-20 md:py-28 lg:py-[120px]">
      <div className="mx-auto max-w-[1212px] px-6 md:px-10 lg:px-0 flex flex-col gap-20 md:gap-[80px] lg:gap-[120px]">
        <Block
          number="01."
          theme="purple"
          eyebrow="Targeting & keyword research"
          headline="Are you where Nigerians look for financial products?"
          body="Live keyword research locked to Nigeria. Every piece of content is built against demonstrated search demand. Traffic arrives pre-qualified, because it found you by searching for exactly what you offer."
          visual={<KeywordCard />}
        />
        <Block
          number="02."
          theme="green"
          eyebrow="Pre-briefed knowledge base"
          headline="Agencies spend their first month learning your business. This one already knows it."
          body="Pre-loaded with your market context, brand voice and category priorities on every invocation. The first brief produces senior-marketer-standard output because the groundwork is already done."
          visual={<KnowledgeCard />}
          reverse
        />
        <Block
          number="03."
          theme="purple"
          eyebrow="Five-channel production"
          headline={
            <>
              Write one brief.{" "}
              <span className="text-[#6b21d4]">
                Come back to five channels of content waiting for you.
              </span>
            </>
          }
          body="A 1–2 person team now covers the surface of a 5-person team. Capacity is no longer set by headcount, it's set by how fast you can write a brief."
          visual={<CampaignsCard />}
        />
        <Block
          number="04."
          theme="green"
          eyebrow="Analytics & attribution"
          headline="You'll know exactly which content turned a search into a customer."
          body="GA4 and Search Console unified in one view. Per-URL performance feeds back into the next planning cycle. The system gets more accurate over time, and your cost per acquisition drops with it."
          cta="Contact Sales"
          visual={<AttributionCard />}
          reverse
        />
      </div>
    </section>
  );
}
