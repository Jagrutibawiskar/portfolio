import Link from "next/link";
import type { ReactNode } from "react";

export function Arrow({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden>
      <path d="M3.5 12.5 12 4M5 3.5h7.5V11" />
    </svg>
  );
}

type PillProps = { href: string; children: ReactNode; quiet?: boolean; download?: boolean };

/** Pill button: the arrow disc grows to fill the pill on hover. */
export function PillLink({ href, children, quiet = false, download }: PillProps) {
  const cls = `group relative isolate inline-flex min-h-13 items-center gap-4 overflow-hidden rounded-full py-1.5 pr-1.5 pl-6 font-semibold transition-[scale,color] duration-300 active:scale-[0.97] ${
    quiet ? "border border-line bg-ink text-paper hover:text-ink" : "bg-paper text-ink"
  }`;
  const inner = (
    <>
      <span className="relative z-10">{children}</span>
      <span className="relative grid size-10 shrink-0 place-items-center">
        <span
          className={`absolute inset-0 rounded-full transition-[scale,background-color] duration-500 ease-out-quint group-hover:scale-[14] group-hover:bg-sun ${quiet ? "bg-raise" : "bg-ink"}`}
        />
        <span className="relative z-10 grid size-4 overflow-hidden text-sun transition-colors duration-300 group-hover:text-ink">
          <Arrow className="col-start-1 row-start-1 size-4 transition-[translate] duration-500 ease-out-quint group-hover:translate-x-full group-hover:-translate-y-full" />
          <Arrow className="col-start-1 row-start-1 size-4 -translate-x-full translate-y-full transition-[translate] duration-500 ease-out-quint group-hover:translate-x-0 group-hover:translate-y-0" />
        </span>
      </span>
    </>
  );
  const external = href.startsWith("http");
  if (external || download)
    return (
      <a href={href} className={cls} download={download} {...(external && { target: "_blank", rel: "noreferrer" })}>
        {inner}
      </a>
    );
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

export function TechIcon({ path, color, className = "size-7" }: { path: string; color: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill={color} className={className} aria-hidden>
      <path d={path} />
    </svg>
  );
}

/** Bar heights come from the index so server and client agree. */
export function Waveform({ bars = 48, className = "" }: { bars?: number; className?: string }) {
  return (
    <div className={`flex items-center gap-[3px] ${className}`} aria-hidden>
      {Array.from({ length: bars }, (_, i) => (
        <span
          key={i}
          className="min-w-[2px] flex-1 animate-bar rounded-full bg-sun"
          style={{
            height: `${22 + ((i * 37 + i * i * 11) % 78)}%`,
            animationDelay: `${-((i * 173) % 1400)}ms`,
          }}
        />
      ))}
    </div>
  );
}
