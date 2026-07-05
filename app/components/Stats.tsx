const stats = [
  { number: "609", suffix: "k", label: "Monthly product page users", suffixColor: "#a78bfa" },
  { number: "7.4", suffix: "M", label: "Organic search impressions" },
  { number: "850", suffix: "+", label: "Keywords ranking in top 3" },
  { number: "3", suffix: "×", label: "AI agent sessions in 90 days" },
];

export default function Stats() {
  return (
    <section className="bg-[#f8f5ff] py-20 md:py-28 lg:py-[120px]">
      <div className="mx-auto max-w-[1220px] px-6 md:px-10 lg:px-0 flex flex-col items-center gap-10 md:gap-[46px]">
        <h2 className="font-[var(--font-poppins)] font-bold text-[#0d1b2a] text-[34px] sm:text-[44px] md:text-[54px] lg:text-[58px] leading-[1.18] tracking-section text-center max-w-[862px]">
          Before the first client, we were the first client.
        </h2>
        <div className="h-px w-full bg-[rgba(107,33,212,0.1)]" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-[60px] w-full max-w-[1031px]">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col gap-3">
              <div className="font-[var(--font-poppins)] font-bold text-[#0d1b2a] text-[42px] sm:text-[52px] lg:text-[64px] leading-none tracking-[-2.56px]">
                {s.number}
                <span style={{ color: s.suffixColor || undefined }}>{s.suffix}</span>
              </div>
              <p className="font-[var(--font-dm-sans)] text-[14px] md:text-[16px] text-[#718096] leading-snug">
                {s.label}
              </p>
            </div>
          ))}
        </div>
        <p className="font-[var(--font-dm-sans)] text-[12px] md:text-[14px] text-[rgba(13,27,42,0.4)] tracking-[0.36px] text-center max-w-[700px]">
          Every institution that joins Maxella runs on the same infrastructure that produced these
          results.
        </p>
      </div>
    </section>
  );
}
