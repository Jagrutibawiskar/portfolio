"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { nav, site, whatsappLink } from "@/lib/site";
import { Share } from "./share";

const format = () =>
  new Intl.DateTimeFormat("en-IN", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" }).format(new Date());

function LocalTime() {
  const [time, setTime] = useState("--:--");
  useEffect(() => {
    const tick = () => setTime(format());
    const first = setTimeout(tick);
    const id = setInterval(tick, 10_000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);
  return <>{time}</>;
}

const ext = { target: "_blank", rel: "noreferrer" };

export function Footer() {
  const link = "inline-flex min-h-11 items-center text-mist underline-offset-4 transition-colors hover:text-sun hover:underline";
  return (
    <footer className="border-t border-line bg-panel">
      <div className="shell grid gap-12 py-14 sm:py-20 lg:grid-cols-[1.5fr_1fr]">
        <Share />
        <div className="grid grid-cols-2 gap-8">
          <nav aria-label="Footer">
            <h2 className="mb-2 font-medium">Pages</h2>
            <ul>
              {[...nav.slice(0, 3), { label: "All projects", href: "/work" }].map((n) => (
                <li key={n.href}><Link className={link} href={n.href}>{n.label}</Link></li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="mb-2 font-medium">Reach me</h2>
            <ul>
              <li><a className={link} href={whatsappLink("Hi Jagruti, ")} {...ext}>WhatsApp</a></li>
              <li><a className={link} href={`mailto:${site.email}`}>Email</a></li>
              <li><a className={link} href={site.linkedin} {...ext}>LinkedIn</a></li>
              <li><a className={link} href={site.github} {...ext}>GitHub</a></li>
              <li><a className={link} href={site.resume} download>Résumé</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="shell flex flex-col gap-2 border-t border-line py-6 text-mist sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} {site.name}, {site.role}</p>
        <p><LocalTime /> in Mumbai (GMT+5:30)</p>
      </div>
    </footer>
  );
}
