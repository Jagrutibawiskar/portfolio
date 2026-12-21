"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState, type KeyboardEvent } from "react";
import { site, whatsappLink } from "@/lib/site";
import { PillLink } from "./ui";

const tabs = [
  {
    id: "hiring",
    label: "I'm hiring",
    lead: "You need an engineer who can take an AI product from a requirement to production.",
    facts: [
      ["Now", "AI Engineer at Cegura Technologies, remote"],
      ["Experience", "1.5 years professional, plus 3+ years freelance"],
      ["Strongest in", "Python, FastAPI, voice AI, LLM applications, Next.js"],
      ["Education", "M.Sc. in Artificial Intelligence, Mumbai University, CGPA 8.97"],
    ],
  },
  {
    id: "project",
    label: "I have a project",
    lead: "You have a problem that takes up your team's day, and you want it handled by software.",
    facts: [
      ["Missed calls", "A voice agent that answers, books and hands over to a person"],
      ["Slow follow-up", "WhatsApp and SMS messages sent straight from your CRM"],
      ["Hard to find", "A fast website with SEO and AEO done properly"],
      ["Only an idea", "The full product: app, backend, payments and launch"],
    ],
  },
] as const;

export function Audience() {
  const [active, setActive] = useState(0);
  const tab = tabs[active];

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const next = 1 - active;
    setActive(next);
    document.getElementById(`tab-${tabs[next].id}`)?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label="What brings you here" className="inline-flex rounded-full border border-line bg-panel p-1.5" onKeyDown={onKeyDown}>
        {tabs.map((t, i) => (
          <button
            key={t.id}
            id={`tab-${t.id}`}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-controls="audience-panel"
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={`relative min-h-11 rounded-full px-5 font-semibold transition-colors duration-300 ${i === active ? "text-ink" : "text-mist hover:text-paper"}`}
          >
            {i === active && (
              <motion.span layoutId="audience-pill" className="absolute inset-0 rounded-full bg-sun" transition={{ type: "spring", stiffness: 320, damping: 30 }} />
            )}
            <span className="relative">{t.label}</span>
          </button>
        ))}
      </div>

      <div id="audience-panel" role="tabpanel" aria-labelledby={`tab-${tab.id}`} className="mt-8 md:min-h-[27rem]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={tab.id}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <p className="max-w-xl text-xl leading-snug sm:text-2xl">{tab.lead}</p>
            <dl className="mt-8 border-t border-line">
              {tab.facts.map(([k, v]) => (
                <div key={k} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
                  <dt className="text-sun">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap gap-3">
              {tab.id === "hiring" ? (
                <>
                  <PillLink href={site.resume} download>Download résumé</PillLink>
                  <PillLink href={site.linkedin} quiet>LinkedIn</PillLink>
                </>
              ) : (
                <>
                  <PillLink href={whatsappLink("Hi Jagruti, I have a project in mind: ")}>WhatsApp me</PillLink>
                  <PillLink href="/#services" quiet>See services</PillLink>
                </>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
