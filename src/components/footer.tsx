"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";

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

export function Footer() {
  const link = "inline-flex min-h-11 items-center underline-offset-4 hover:text-sun hover:underline";
  return (
    <footer className="shell">
      <div className="flex flex-col gap-6 border-t border-line py-10 md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} {site.name}</p>
        <p className="text-mist"><LocalTime /> in Mumbai (GMT+5:30)</p>
        <div className="flex flex-wrap gap-x-7">
          <a className={link} href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a className={link} href={site.github} target="_blank" rel="noreferrer">GitHub</a>
          <a className={link} href={site.resume} download>Résumé</a>
        </div>
      </div>
    </footer>
  );
}
