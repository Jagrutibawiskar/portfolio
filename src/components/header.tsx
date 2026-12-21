"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useState } from "react";
import { nav } from "@/lib/site";
import { SoundToggle } from "./sound";
import { PillLink } from "./ui";

export function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setSolid(y > 40);
    setHidden(y > 400 && y > prev);
  });

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    // The menu is phone only, so close it if the screen grows past that.
    const wide = matchMedia("(min-width: 48rem)");
    const onWide = () => setOpen(false);
    addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.body.style.overflow = "";
      removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  const bar = "absolute top-1/2 left-1/2 h-0.5 w-5 -translate-x-1/2 bg-paper transition-[translate,rotate] duration-300";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[translate,background-color] duration-500 ease-out-quint focus-within:translate-y-0 ${hidden && !open ? "-translate-y-full" : ""} ${solid || open ? "bg-ink/95" : ""}`}
    >
      <div className="shell relative z-10 flex h-20 items-center justify-between">
        <Link href="/" className="flex min-h-12 items-center gap-3" onClick={() => setOpen(false)}>
          <span className="relative size-12 shrink-0 overflow-hidden rounded-full bg-sun">
            <Image src="/jagruti-avatar.webp" alt="" fill sizes="48px" className="object-cover" />
          </span>
          <span className="leading-tight">
            <span className="block text-lg font-medium tracking-tight">Jagruti Bawiskar</span>
            <span className="block text-sm text-mist">AI Engineer, Mumbai</span>
          </span>
        </Link>
        <nav className="ml-auto hidden items-center gap-8 md:flex" aria-label="Main">
          {nav.slice(0, 3).map((n) => (
            <Link key={n.href} href={n.href} className="group relative py-3">
              {n.label}
              <span className="absolute inset-x-0 bottom-2 h-0.5 origin-right scale-x-0 bg-sun transition-[scale] duration-500 ease-out-quint group-hover:origin-left group-hover:scale-x-100" />
            </Link>
          ))}
          <PillLink href="/#contact">Let&apos;s talk</PillLink>
        </nav>
        <div className="ml-auto md:ml-4"><SoundToggle /></div>
        <button
          type="button"
          className="relative ml-2 size-12 rounded-full border border-line md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          <span className={`${bar} ${open ? "rotate-45" : "-translate-y-1"}`} />
          <span className={`${bar} ${open ? "-rotate-45" : "translate-y-1"}`} />
        </button>
      </div>
      <motion.div className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-sun" style={{ scaleX: scrollYProgress }} />

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            className="shell absolute inset-x-0 top-full flex h-[calc(100dvh-5rem)] flex-col bg-ink pt-6 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {nav.map((n, i) => (
              <motion.div
                key={n.href}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 + i * 0.06, duration: 0.5 }}
              >
                <Link
                  href={n.href}
                  className="block border-b border-line py-5 text-4xl font-medium tracking-tight"
                  onClick={() => setOpen(false)}
                >
                  {n.label}
                </Link>
              </motion.div>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
