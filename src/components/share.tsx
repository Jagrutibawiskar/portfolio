"use client";

import { Check, Link2, MessageCircle, Share2 } from "lucide-react";
import { useState, useSyncExternalStore } from "react";
import { site } from "@/lib/site";

const never = () => () => {};
const pageUrl = () => location.origin + location.pathname;
const message = `${site.name}, ${site.role}: voice agents, chatbots and automation.`;

/** Share row: WhatsApp, LinkedIn, copy link, and the phone's own share sheet. */
export function Share() {
  const [note, setNote] = useState("");
  const native = useSyncExternalStore(never, () => typeof navigator.share === "function", () => false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(pageUrl());
      setNote("Link copied");
    } catch {
      setNote(pageUrl());
    }
    setTimeout(() => setNote(""), 3000);
  };
  const popup = (url: string) => window.open(url, "_blank", "noopener");

  const btn = "inline-flex min-h-12 items-center gap-2.5 rounded-full border border-line px-5 font-medium transition-colors duration-300 hover:border-sun hover:bg-sun hover:text-ink";
  return (
    <div>
      <h2 className="text-2xl font-medium tracking-tight">Know someone who needs this?</h2>
      <div className="mt-5 flex flex-wrap gap-2.5">
        <button type="button" className={btn} onClick={() => popup(`https://wa.me/?text=${encodeURIComponent(`${message}\n${pageUrl()}`)}`)}>
          <MessageCircle className="size-5" aria-hidden />WhatsApp
        </button>
        <button type="button" className={btn} onClick={() => popup(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(pageUrl())}`)}>
          <span className="text-lg leading-none font-bold" aria-hidden>in</span>LinkedIn
        </button>
        <button type="button" className={btn} onClick={copy}>
          {note ? <Check className="size-5" aria-hidden /> : <Link2 className="size-5" aria-hidden />}Copy link
        </button>
        {native && (
          <button type="button" className={btn} onClick={() => navigator.share({ title: site.name, text: message, url: pageUrl() }).catch(() => {})}>
            <Share2 className="size-5" aria-hidden />More
          </button>
        )}
      </div>
      <p role="status" className="mt-3 min-h-6 text-sun">{note}</p>
    </div>
  );
}
