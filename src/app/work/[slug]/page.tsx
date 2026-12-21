import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectVisual } from "@/components/art";
import { Reveal, Title } from "@/components/motion";
import { Arrow, PillLink } from "@/components/ui";
import { JsonLd } from "@/components/faq";
import { projects } from "@/lib/projects";
import { breadcrumbs, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return pageMeta({ title: `${p.title}: ${p.type}`, description: `${p.line} ${p.intro}`.slice(0, 155).replace(/\s\S*$/, "") + "…", path: `/work/${slug}`, image: `/og/${slug}.jpg` });
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((x) => x.slug === slug);
  if (index < 0) notFound();
  const p = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="pt-32 sm:pt-44">
      <JsonLd
        graph={[
          {
            "@type": "CreativeWork",
            name: p.title,
            description: p.line,
            url: `${site.url}/work/${slug}`,
            image: `${site.url}/og/${slug}.jpg`,
            contributor: { "@type": "Person", "@id": `${site.url}/#person`, name: site.name },
            ...(p.url && { sameAs: p.url }),
          },
          breadcrumbs([{ name: "Work", path: "/work" }, { name: p.title, path: `/work/${slug}` }]),
        ]}
      />
      <header className="shell">
        <h1 className="text-display leading-none font-bold tracking-[-0.035em]">{p.title}</h1>
        <div className="mt-8 grid gap-8 md:grid-cols-[1.4fr_0.6fr] md:items-end md:gap-16">
          <p className="max-w-2xl text-xl leading-relaxed text-mist sm:text-2xl sm:leading-relaxed">{p.intro}</p>
          <dl className="grid gap-4 border-l-2 border-sun pl-5">
            <div><dt className="text-mist">Type</dt><dd className="font-medium">{p.type}</dd></div>
            <div><dt className="text-mist">Where</dt><dd className="font-medium">{p.context}</dd></div>
          </dl>
        </div>
        {p.url && <div className="mt-9"><PillLink href={p.url}>Visit live site</PillLink></div>}
      </header>

      <Reveal className="shell mt-14">
        <div className="rounded-card border border-line bg-panel p-3 sm:p-6">
          <div className={`relative overflow-hidden rounded-2xl bg-ink ${p.image ? "aspect-[3/2]" : "aspect-[5/3] sm:aspect-[2/1]"}`}>
            <ProjectVisual project={p} sizes="(min-width: 1312px) 1200px, 94vw" preload />
          </div>
        </div>
      </Reveal>

      <section className="shell section-gap grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
        <Title className="lg:sticky lg:top-28 lg:self-start">What I built</Title>
        <div className="border-t border-line">
          {p.built.map((b) => (
            <Reveal key={b.title}>
              <div className="border-b border-line py-8">
                <h3 className="text-2xl font-medium tracking-tight">{b.title}</h3>
                <p className="mt-3 max-w-2xl text-lg leading-relaxed text-mist">{b.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="shell">
        <Title>How it flows</Title>
        <ol className="mt-10 flex flex-col gap-3 md:flex-row md:flex-wrap md:items-center">
          {p.flow.map((f, i) => (
            <li key={f}>
              <Reveal delay={i * 0.07} className="flex flex-col gap-3 md:flex-row md:items-center">
                <span className={`rounded-2xl border px-6 py-5 text-lg font-medium ${i === 0 ? "border-sun bg-sun text-ink" : "border-line bg-panel"}`}>{f}</span>
                {i < p.flow.length - 1 && <Arrow className="ml-6 size-5 rotate-135 text-sun md:ml-0 md:rotate-45" />}
              </Reveal>
            </li>
          ))}
        </ol>
        <p className="mt-10 max-w-3xl leading-relaxed text-mist"><span className="text-paper">Worked with: </span>{p.stack.join(", ")}.</p>
      </section>

      <Link href={`/work/${next.slug}`} className="group mt-24 block border-t border-line transition-colors duration-500 hover:bg-sun hover:text-ink sm:mt-32">
        <span className="shell flex items-center justify-between gap-6 py-14 sm:py-20">
          <span>
            <span className="block text-mist transition-colors duration-500 group-hover:text-ink">Next project</span>
            <span className="mt-2 block text-title leading-tight font-medium tracking-[-0.03em]">{next.title}</span>
          </span>
          <Arrow className="size-10 shrink-0 transition-[translate] duration-500 ease-out-quint group-hover:translate-x-2 group-hover:-translate-y-2 sm:size-16" />
        </span>
      </Link>
    </article>
  );
}
