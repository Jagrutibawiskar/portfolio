import Image from "next/image";
import type { ArtKind, Project } from "@/lib/projects";
import { Waveform } from "./ui";

const node = "rounded-xl border border-line bg-raise px-2.5 py-2 text-xs @md:px-4 @md:py-3 @md:text-sm";

function VoiceArt() {
  return (
    <div className="flex size-full flex-col justify-center gap-3 p-5 @md:gap-7 @md:p-10">
      <p className="font-medium @md:text-2xl">Type a line. Hear it back.</p>
      <Waveform bars={44} className="h-12 shrink-0 @md:h-28" />
      <div className="flex gap-2">
        <span className={node}>Record</span>
        <span className={node}>Clone</span>
        <span className="rounded-xl bg-sun px-3 py-2 text-xs font-semibold text-ink @md:px-4 @md:py-3 @md:text-sm">Generate</span>
      </div>
    </div>
  );
}

function CleanseArt() {
  const kept = [80, 62, 91, 70, 85];
  const removed = [55, 40, 64];
  return (
    <div className="grid size-full grid-cols-2 content-center gap-8 p-6 @md:p-10">
      {[
        { label: "Cleaned", rows: kept, bar: "bg-sun", text: "text-sun" },
        { label: "Removed", rows: removed, bar: "bg-line", text: "text-mist" },
      ].map((c) => (
        <div key={c.label} className="space-y-2.5">
          <p className={`mb-4 font-medium ${c.text}`}>{c.label}</p>
          {c.rows.map((w) => (
            <div key={w} className={`h-3 rounded @md:h-4 ${c.bar}`} style={{ width: `${w}%` }} />
          ))}
        </div>
      ))}
    </div>
  );
}

const graphs = {
  collect: { hub: "11 langs", left: ["WhatsApp", "SMS", "AI voice call"], right: ["Payment link", "Human agent"] },
  outreach: { hub: "n8n", left: ["CRM contact", "Conditions", "Schedule"], right: ["WhatsApp"] },
};

export function FlowArt({ kind }: { kind: keyof typeof graphs }) {
  const { hub, left, right } = graphs[kind];
  const leftY = [50, 120, 190];
  const rightY = right.length === 2 ? [70, 170] : [120];
  const paths = [
    ...leftY.map((y) => `M70 ${y} C140 ${y} 140 120 200 120`),
    ...rightY.map((y) => `M200 120 C260 120 260 ${y} 330 ${y}`),
  ];
  return (
    <div className="@container relative size-full">
      <svg viewBox="0 0 400 240" preserveAspectRatio="none" className="absolute inset-0 size-full" fill="none" aria-hidden>
        {paths.map((d, i) => (
          <g key={d}>
            <path d={d} stroke="var(--color-line)" strokeWidth="1.5" />
            <circle r="3.5" fill="var(--color-sun)" className="motion-reduce:hidden">
              <animateMotion dur="2.8s" begin={`-${i * 0.7}s`} repeatCount="indefinite" path={d} />
            </circle>
          </g>
        ))}
      </svg>
      {left.map((l, i) => (
        <span key={l} className={`${node} absolute left-[5%] -translate-y-1/2`} style={{ top: `${(leftY[i] / 240) * 100}%` }}>{l}</span>
      ))}
      <span className="absolute top-1/2 left-1/2 grid size-14 -translate-1/2 place-items-center rounded-full bg-sun text-xs font-semibold text-ink @md:size-22 @md:text-base">
        {hub}
      </span>
      {right.map((r, i) => (
        <span key={r} className={`${node} absolute right-[5%] -translate-y-1/2`} style={{ top: `${(rightY[i] / 240) * 100}%` }}>{r}</span>
      ))}
    </div>
  );
}

/** Drawn diagrams stand in for projects that have no public page to show. */
function Art({ kind }: { kind: ArtKind }) {
  if (kind === "voice") return <VoiceArt />;
  if (kind === "cleanse") return <CleanseArt />;
  return <FlowArt kind={kind} />;
}

export function ProjectVisual({ project, sizes, preload }: { project: Project; sizes: string; preload?: boolean }) {
  if (project.image)
    return (
      <Image
        src={project.image}
        alt={`${project.title} homepage`}
        fill
        sizes={sizes}
        preload={preload}
        className="object-cover object-top"
      />
    );
  return project.art ? <div className="@container size-full"><Art kind={project.art} /></div> : null;
}
