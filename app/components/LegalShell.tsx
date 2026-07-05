import Footer from "./Footer";
import Nav from "./Nav";

export default function LegalShell({
  title,
  effectiveDate,
  children,
}: {
  title: string;
  effectiveDate: string;
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen bg-white flex flex-col">
      <Nav />
      <section className="flex-1 pt-[120px] pb-20 md:pb-28">
        <div className="mx-auto w-full max-w-[1190px] px-6 md:px-10 lg:px-0">
          <header className="flex flex-col gap-4 mb-10 md:mb-14">
            <h1 className="font-[var(--font-poppins)] font-semibold text-[#2b2a30] text-[36px] sm:text-[44px] md:text-[52px] lg:text-[56px] leading-[1.4] tracking-[-1px]">
              {title}
            </h1>
            <p className="font-[var(--font-poppins)] font-semibold text-[#565560] text-[14px] md:text-[16px] leading-[1.6]">
              {effectiveDate}
            </p>
          </header>
          <div className="flex flex-col gap-10 md:gap-12">{children}</div>
        </div>
      </section>
      <Footer />
    </main>
  );
}

interface SectionProps {
  number: number | string;
  title: string;
  children: React.ReactNode;
}

export function LegalSection({ number, title, children }: SectionProps) {
  return (
    <article className="flex flex-col gap-3">
      <h2 className="font-[var(--font-poppins)] font-semibold text-[#2b2a30] text-[20px] md:text-[24px] leading-[1.4]">
        <span className="inline-block w-9">{number}.</span>
        {title}
      </h2>
      <div className="font-[var(--font-dm-sans)] text-[#686672] text-[15px] md:text-[16px] leading-[1.8] flex flex-col gap-4">
        {children}
      </div>
    </article>
  );
}

export function LegalSubsection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2 mt-2">
      <h3 className="font-[var(--font-poppins)] font-semibold text-[#2b2a30] text-[17px] md:text-[18px] leading-[1.4]">
        {title}
      </h3>
      <div className="flex flex-col gap-3">{children}</div>
    </div>
  );
}

export function LegalList({ items, ordered }: { items: React.ReactNode[]; ordered?: boolean }) {
  const Tag = ordered ? "ol" : "ul";
  return (
    <Tag
      className={`pl-6 flex flex-col gap-2 ${
        ordered ? "list-decimal" : "list-disc marker:text-[#a78bfa]"
      }`}
    >
      {items.map((item, i) => (
        <li key={i} className="leading-[1.7]">
          {item}
        </li>
      ))}
    </Tag>
  );
}
