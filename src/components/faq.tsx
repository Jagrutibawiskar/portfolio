export type QA = { q: string; a: string };

export function Faq({ items }: { items: QA[] }) {
  return (
    <div className="border-t border-line">
      {items.map((f) => (
        <details key={f.q} name="faq" className="group border-b border-line">
          <summary className="flex min-h-16 items-center justify-between gap-6 py-5 transition-colors duration-300 hover:text-sun">
            <h3 className="text-lg leading-snug font-medium sm:text-xl">{f.q}</h3>
            <span className="relative size-5 shrink-0 text-sun" aria-hidden>
              <span className="absolute top-1/2 h-0.5 w-5 -translate-y-1/2 bg-current" />
              <span className="absolute top-1/2 h-0.5 w-5 -translate-y-1/2 rotate-90 bg-current transition-[rotate] duration-300 group-open:rotate-0" />
            </span>
          </summary>
          <p className="max-w-2xl pb-6 leading-relaxed text-mist">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export const faqSchema = (items: QA[]) => ({
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export function JsonLd({ graph }: { graph: object[] }) {
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
