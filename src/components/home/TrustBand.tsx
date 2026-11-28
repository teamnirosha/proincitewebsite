/**
 * Restrained framework strip. Text only — no third-party logos — and an
 * explicit statement that listing implies no affiliation or endorsement.
 * The second copy exists only to make the loop seamless and is hidden from
 * assistive tech; under reduced motion the track does not move.
 */
const ITEMS = [
  "ISO/IEC 27001",
  "SOC 2 (AICPA)",
  "DPDP Act, 2023",
  "NIST AI RMF",
  "HIPAA",
  "ISO/IEC 42001",
  "CMMI",
  "PCI DSS",
  "ISO 9001",
  "GDPR",
  "ISO 22301",
  "CMMC",
];

function Row({ hidden }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center gap-10 pr-10" aria-hidden={hidden || undefined}>
      {ITEMS.map((i) => (
        <li key={i} className="flex items-center gap-10 whitespace-nowrap font-mono text-[0.8125rem] tracking-[0.08em] text-verdigris uppercase">
          {i}
          <span className="size-1 rounded-full bg-verdigris/40" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );
}

export function TrustBand() {
  return (
    <section aria-labelledby="frameworks-strip" className="border-b border-line bg-white">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-4 px-5 py-6 sm:px-8 md:flex-row md:items-center md:gap-8 lg:px-10">
        <h2 id="frameworks-strip" className="eyebrow shrink-0 text-ink-3">
          Frameworks we work across
        </h2>
        <div className="marquee relative flex min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="marquee-track flex w-max motion-reduce:animate-none">
            <Row />
            <Row hidden />
          </div>
        </div>
      </div>
      <p className="mx-auto max-w-[1240px] px-5 pb-5 text-xs text-ink-3 sm:px-8 lg:px-10">
        Names belong to their respective owners. Listing indicates subject areas only and implies no affiliation, endorsement,
        accreditation or certification.
      </p>
    </section>
  );
}
