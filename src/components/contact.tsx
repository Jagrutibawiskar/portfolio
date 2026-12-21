"use client";

import { Mail, MessageCircle } from "lucide-react";
import { useState, type FormEvent } from "react";
import { site, whatsappLink } from "@/lib/site";
import { Magnetic, Reveal } from "./motion";

const topics = ["A full-time role", "An AI voice agent", "A chatbot or automation", "A website or full product", "SEO and AEO"];
const field = "w-full rounded-xl border border-line bg-ink px-4 py-3.5 text-base placeholder:text-mist/70 focus:border-sun focus:outline-none";

/** Opens WhatsApp or the mail app with the message filled in, so no server is needed. */
function MessageForm() {
  const [note, setNote] = useState("");
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const via = (e.nativeEvent as SubmitEvent).submitter?.getAttribute("value");
    const text = `Hi Jagruti, I'm ${data.get("name")}.\nIt's about: ${data.get("topic")}.\n\n${data.get("message")}`;
    if (via === "email") {
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(String(data.get("topic")))}&body=${encodeURIComponent(text)}`;
      setNote("Your mail app should open with the message ready to send.");
    } else {
      window.open(whatsappLink(text), "_blank", "noopener");
      setNote("WhatsApp should open with the message ready to send.");
    }
  };
  return (
    <form onSubmit={onSubmit} className="grid gap-5 rounded-card border border-line bg-panel p-5 sm:grid-cols-2 sm:p-8">
      <label className="grid gap-2">
        Your name
        <input name="name" required autoComplete="name" className={field} />
      </label>
      <label className="grid gap-2">
        What is it about?
        <select name="topic" className={field}>
          {topics.map((t) => <option key={t}>{t}</option>)}
        </select>
      </label>
      <label className="grid gap-2 sm:col-span-2">
        Message
        <textarea name="message" required rows={4} placeholder="What you need, and by when" className={field} />
      </label>
      <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
        <button value="whatsapp" className="min-h-13 rounded-full bg-sun px-7 font-semibold text-ink transition-[scale,background-color] duration-300 hover:bg-paper active:scale-[0.97]">
          Send on WhatsApp
        </button>
        <button value="email" className="min-h-13 rounded-full border border-line px-7 font-semibold transition-[scale,border-color] duration-300 hover:border-sun active:scale-[0.97]">
          Send by email
        </button>
        <p role="status" className="text-mist">{note}</p>
      </div>
    </form>
  );
}

export function Contact() {
  const pill = "inline-flex min-h-13 items-center gap-3 rounded-full border border-paper/70 px-5 font-semibold transition-colors duration-300 hover:border-sun hover:bg-sun hover:text-ink sm:px-6";
  return (
    <section id="contact" className="shell pt-12 pb-20 sm:pb-28">
      <Reveal className="relative mx-auto w-fit text-center">
        <h2 className="text-[clamp(3.2rem,12.5vw,11rem)] leading-[0.88] font-bold tracking-[-0.05em] uppercase">
          Let&apos;s work<br />together
        </h2>
        <Magnetic className="absolute top-full left-1/2 mt-3 -ml-12 sm:top-1/2 sm:-mt-16 sm:-ml-16" strength={0.5}>
          <a
            href={whatsappLink("Hi Jagruti, I'd like to work with you.")}
            target="_blank"
            rel="noreferrer"
            className="grid size-24 place-items-center rounded-full bg-sun font-semibold text-ink transition-[scale] duration-500 ease-out-quint hover:scale-110 sm:size-32 sm:text-xl"
          >
            Hire me
          </a>
        </Magnetic>
      </Reveal>
      <Reveal className="mt-34 flex flex-wrap justify-center gap-3 sm:mt-10" delay={0.1}>
        <a href={`mailto:${site.email}`} className={pill}><Mail className="size-5 shrink-0" aria-hidden />{site.email}</a>
        <a href={whatsappLink("Hi Jagruti, ")} target="_blank" rel="noreferrer" className={pill}><MessageCircle className="size-5 shrink-0" aria-hidden />{site.phone}</a>
      </Reveal>
      <Reveal className="mx-auto mt-14 max-w-3xl">
        <MessageForm />
      </Reveal>
    </section>
  );
}
