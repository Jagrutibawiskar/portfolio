import Image from "next/image";
import { ProjectVisual } from "@/components/art";
import { Audience } from "@/components/audience";
import { Contact } from "@/components/contact";
import { Faq, faqSchema, JsonLd } from "@/components/faq";
import { Hero } from "@/components/hero";
import { PhotoReveal, Reveal, Title } from "@/components/motion";
import { Credentials, Ribbon, Timeline } from "@/components/scroll-pieces";
import { Services } from "@/components/services";
import { Arrow, PillLink, TechIcon } from "@/components/ui";
import { WorkCard } from "@/components/work-card";
import { projects } from "@/lib/projects";
import { pageMeta } from "@/lib/seo";
import { services } from "@/lib/services";
import { faqs, repos, site, skills } from "@/lib/site";
import { tech } from "@/lib/tech";

const steps = [
  { title: "Scope", text: "We talk through the problem. I write down what will be built, what won't, and how we'll know it works." },
  { title: "Build", text: "You see working software early, and we adjust it together while changes are still cheap." },
  { title: "Hand over", text: "I deploy it, walk you through it, and leave you with the code and what you need to run it." },
];

export const metadata = pageMeta({
  title: `${site.name} | AI Engineer for voice agents and automation`,
  description: site.description,
  path: "/",
  image: "/og/home.jpg",
  absolute: true,
});

// General questions first, then the ones about each service.
const allFaqs = [...faqs, ...services.flatMap((s) => s.faqs)];

const graph = [
  {
    "@type": "ProfilePage",
    "@id": `${site.url}/#page`,
    url: site.url,
    name: `${site.name}, ${site.role}`,
    mainEntity: { "@id": `${site.url}/#person` },
  },
  {
    "@type": "Person",
    "@id": `${site.url}/#person`,
    name: site.name,
    jobTitle: site.role,
    url: site.url,
    image: `${site.url}/jagruti.jpg`,
    email: `mailto:${site.email}`,
    description: site.description,
    address: { "@type": "PostalAddress", addressLocality: "Mumbai", addressCountry: "IN" },
    worksFor: { "@type": "Organization", name: "Cegura Technologies", url: "https://cegura.com" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Mumbai University" },
    sameAs: [site.linkedin, site.github],
    knowsAbout: ["Voice AI", "AI chatbots", "Workflow automation", "FastAPI", "Next.js", "SEO", "AEO", "GEO"],
    makesOffer: services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.name, description: s.answer, url: `${site.url}/#services`, areaServed: ["India", "United Kingdom", "United States"] },
    })),
  },
  { "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: site.name, publisher: { "@id": `${site.url}/#person` } },
  faqSchema(allFaqs),
];

export default function Home() {
  return (
    <>
      <JsonLd graph={graph} />
      <Hero tech={tech} />

      <section aria-label="Tools I use" className="group overflow-hidden fade-x py-16 sm:py-24">
        <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex shrink-0" aria-hidden={copy === 1}>
              {tech.map((t) => (
                <li key={t.name} className="mr-14 flex items-center gap-3 text-2xl font-medium text-mist sm:mr-20 sm:text-3xl">
                  <TechIcon path={t.path} color={t.color} className="size-8" />
                  {t.name}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </section>

      <section className="shell grid items-start gap-12 pb-12 md:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <PhotoReveal className="aspect-[4/5] w-full max-md:hidden">
          <Image src="/jagruti.jpg" alt="Portrait of Jagruti Bawiskar" fill sizes="(min-width: 768px) 38vw, 90vw" className="object-cover" />
        </PhotoReveal>
        <div>
          <Title className="mb-8">What brings you here?</Title>
          <Audience />
        </div>
      </section>

      <section id="work" className="shell section-gap">
        <Title className="mx-auto max-w-3xl text-center">Products I&apos;ve built and shipped</Title>
        <div className="mt-12 grid gap-5 sm:mt-16 md:grid-cols-2">
          {projects.filter((p) => p.featured).map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 0.1}>
              <WorkCard href={`/work/${p.slug}`} type={p.type} title={p.title} line={p.line}>
                <ProjectVisual project={p} sizes="(min-width: 768px) 45vw, 92vw" />
              </WorkCard>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <PillLink href="/work">All projects</PillLink>
        </div>
      </section>

      <Services />

      <section id="experience" className="shell section-gap grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Title>Where I&apos;ve worked</Title>
          <p className="mt-5 max-w-sm leading-relaxed text-mist">Product engineering at a company, alongside freelance projects since 2023.</p>
          <div className="mt-7"><PillLink href={site.resume} download>Download résumé</PillLink></div>
        </div>
        <Timeline />
      </section>

      <section className="shell pb-12">
        <Title>Tools and skills</Title>
        <dl className="mt-10 border-t border-line">
          {skills.map((s) => (
            <Reveal key={s.group}>
              <div className="group grid gap-2 border-b border-line py-6 transition-colors duration-300 hover:bg-panel md:grid-cols-[18rem_1fr] md:gap-8 md:px-4">
                <dt className="text-xl font-medium transition-colors duration-300 group-hover:text-sun">{s.group}</dt>
                <dd className="leading-relaxed text-mist">{s.items}</dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </section>

      <section className="shell section-gap">
        <Title className="max-w-2xl">How a project with me runs</Title>
        <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-6">
          {steps.map((s, i) => (
            <li key={s.title}>
              <Reveal delay={i * 0.12}>
                <div className="flex items-center gap-4" aria-hidden>
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-sun text-xl font-semibold text-ink">{i + 1}</span>
                  <span className="h-0.5 flex-1 bg-line" />
                </div>
                <h3 className="mt-6 text-2xl font-medium tracking-tight">{s.title}</h3>
                <p className="mt-3 max-w-sm leading-relaxed text-mist">{s.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section className="pb-12">
        <div className="shell flex flex-col items-start justify-between gap-7 md:flex-row md:items-end">
          <Title>Experiments on GitHub</Title>
          <PillLink href={site.github} quiet>Open GitHub</PillLink>
        </div>
        <div className="group mt-12 overflow-hidden">
          <div className="flex w-max animate-marquee group-focus-within:[animation-play-state:paused] group-hover:[animation-play-state:paused] motion-reduce:w-auto motion-reduce:overflow-x-auto">
            {[0, 1].map((copy) => (
              <ul key={copy} className={`flex shrink-0 ${copy ? "motion-reduce:hidden" : ""}`} aria-hidden={copy === 1}>
                {repos.map((r) => (
                  <li key={r.path} className="mr-4 w-72 sm:w-96">
                    <a
                      href={`${site.github}/${r.path}`}
                      target="_blank"
                      rel="noreferrer"
                      tabIndex={copy ? -1 : undefined}
                      className="flex h-full flex-col justify-between gap-8 rounded-card border border-line bg-panel p-6 transition-colors duration-300 hover:border-sun"
                    >
                      <div>
                        <h3 className="text-xl font-medium">{r.name}</h3>
                        <p className="mt-2 text-mist">{r.note}</p>
                      </div>
                      <span className="flex items-center justify-between text-sun">{r.lang}<Arrow /></span>
                    </a>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>

      <section className="overflow-hidden pt-16 sm:pt-24">
        <Title className="shell text-center">Degrees, certificates and a paper</Title>
        <div className="mx-auto mt-8 max-w-[90rem]"><Credentials /></div>
      </section>

      <section className="shell section-gap grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
        <Title>Questions people ask</Title>
        <Faq items={allFaqs} />
      </section>

      <Ribbon />
      <Contact />
    </>
  );
}
