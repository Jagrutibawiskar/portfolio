import type { ReactNode } from "react";
import { services } from "@/lib/services";
import { FlowArt } from "./art";
import { Reveal, Title } from "./motion";
import { Arrow, PillLink, Waveform } from "./ui";

function Card({ id, title, text, children, wide }: { id: string; title: string; text: string; children: ReactNode; wide?: boolean }) {
  const service = services.find((s) => s.id === id);
  return (
    <Reveal className={wide ? "md:col-span-2" : ""}>
      <article className={`grid h-full gap-8 overflow-hidden rounded-card border border-line bg-panel p-6 sm:p-10 ${wide ? "md:grid-cols-2 md:items-start" : "content-between"}`}>
        <div>
          <h3 className="text-2xl font-medium tracking-tight sm:text-3xl">{title}</h3>
          <p className="mt-3 max-w-md leading-relaxed text-mist">{text}</p>
          {service && (
            <details className="group mt-4">
              <summary className="inline-flex min-h-11 items-center gap-2 font-medium text-sun underline-offset-4 hover:underline">
                What you get
                <Arrow className="size-3.5 rotate-135 transition-[rotate] duration-300 group-open:-rotate-45" />
              </summary>
              <p className="mt-2 max-w-md leading-relaxed text-mist">{service.answer}</p>
              <ul className="mt-5 max-w-md space-y-4">
                {service.gets.map((g) => (
                  <li key={g.title} className="border-l-2 border-sun pl-4">
                    <h4 className="font-medium">{g.title}</h4>
                    <p className="mt-1 leading-relaxed text-mist">{g.text}</p>
                  </li>
                ))}
              </ul>
            </details>
          )}
        </div>
        {children}
      </article>
    </Reveal>
  );
}

const code = [
  ["@app", ".post(", '"/calls/ended"', ")"],
  ["async def", " call_ended(call: Call):"],
  ["    lead = ", "await", " crm.save(call)"],
  ["    if", " lead.wants_callback:"],
  ["        await", " notify_team(lead)"],
  ["    return", ' {"saved": ', "True", "}"],
];
const isKey = /^(\s*)(@app|async def|await|if|return|True)/;

export function Services() {
  return (
    <section id="services" className="shell section-gap">
      <div className="flex flex-col items-start justify-between gap-7 md:flex-row md:items-end">
        <Title className="max-w-2xl">What I can take off your plate</Title>
        <PillLink href="/#contact">Contact me</PillLink>
      </div>
      <div className="mt-12 grid gap-4 md:grid-cols-2">
        <Card id="ai-voice-agents" wide title="Voice agents and chatbots" text="An assistant that picks up calls or replies to messages, answers from your own information, and hands over to a person when it should. I've built these for calling, hiring and EMI collections.">
          <div className="rounded-2xl bg-ink p-5 sm:p-7">
            <Waveform bars={40} className="h-14 sm:h-18" />
            <p className="mt-6 w-fit rounded-2xl rounded-bl-sm bg-raise px-4 py-3">Can I move my appointment to Friday?</p>
            <p className="mt-2 ml-auto w-fit rounded-2xl rounded-br-sm bg-sun px-4 py-3 text-ink">Of course. Would morning or afternoon suit you?</p>
          </div>
        </Card>
        <Card id="workflow-automation" title="Workflow automation" text="Follow-ups, lead lists and data entry that run on their own through n8n or Python, connected to your CRM and WhatsApp.">
          <div className="-mx-2 h-52 sm:h-60"><FlowArt kind="outreach" /></div>
        </Card>
        <Card id="seo-aeo" title="SEO, AEO and marketing" text="Pages that Google can rank and AI assistants can quote, plus content in English and Hindi. I do this for AstroVeda across search and four social channels.">
          <div className="rounded-2xl bg-ink p-5 sm:p-6" aria-hidden>
            <p className="rounded-full border border-line px-5 py-3">How is a Kundali calculated?</p>
            <div className="mt-5 space-y-2.5">
              <div className="h-3 w-full rounded bg-raise" />
              <div className="h-3 w-11/12 rounded bg-raise" />
              <div className="h-3 w-3/5 rounded bg-raise" />
            </div>
            <p className="mt-5 text-sun">Source: your website</p>
          </div>
        </Card>
        <Card id="full-stack-ai-products" wide title="Full products, launched" text="Interface, API, database, sign-up, payments and deployment from one person. Good for a first version, or for adding AI to a system you already run.">
          <pre className="overflow-x-auto rounded-2xl bg-ink p-5 font-mono text-sm leading-7 sm:p-7" aria-label="Example of a FastAPI endpoint">
            {code.map((line, i) => (
              <div key={i}>
                {line.map((t, j) => (
                  <span key={j} className={isKey.test(t) ? "text-sun" : t.startsWith('"') ? "text-[#8fd3b6]" : "text-mist"}>{t}</span>
                ))}
              </div>
            ))}
          </pre>
        </Card>
      </div>
    </section>
  );
}
