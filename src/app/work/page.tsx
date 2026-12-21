import { ProjectVisual } from "@/components/art";
import { Reveal } from "@/components/motion";
import { WorkCard } from "@/components/work-card";
import { projects } from "@/lib/projects";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "AI, voice and automation projects",
  description: "Eight products and tools built by Jagruti Bawiskar, across AI calling, HR, collections, astrology, voice, web and automation.",
  path: "/work",
  image: "/og/home.jpg",
});

export default function Work() {
  return (
    <div className="shell pt-32 pb-24 sm:pt-44">
      <h1 className="max-w-4xl text-display leading-none font-bold tracking-[-0.035em]">All projects</h1>
      <div className="mt-12 grid gap-5 sm:mt-16 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 2) * 0.1}>
            <WorkCard href={`/work/${p.slug}`} type={p.type} title={p.title} line={p.line}>
              <ProjectVisual project={p} sizes="(min-width: 768px) 45vw, 92vw" />
            </WorkCard>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
