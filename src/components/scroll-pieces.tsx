"use client";

import { motion, useAnimationFrame, useInView, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { credentials, jobs } from "@/lib/site";

/** Work history with a line that draws itself as you scroll. */
export function Timeline() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  return (
    <ol ref={ref} className="relative pl-8 sm:pl-12">
      <span className="absolute top-2 bottom-0 left-[5px] w-0.5 bg-line" aria-hidden />
      <motion.span className="absolute top-2 bottom-0 left-[5px] w-0.5 origin-top bg-sun" style={{ scaleY }} aria-hidden />
      {jobs.map((j) => (
        <motion.li
          key={j.org}
          className="relative pb-14 last:pb-0"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "0px 0px -15% 0px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="absolute top-2 -left-8 size-3 rounded-full border-2 border-sun bg-ink sm:-left-12" aria-hidden />
          <p className="text-mist">{j.dates}</p>
          <h3 className="mt-1 text-2xl font-medium tracking-tight">{j.role}</h3>
          <p className="mt-1 text-sun">{j.org}, {j.place}</p>
          <ul className="mt-4 max-w-2xl space-y-2 leading-relaxed text-mist">
            {j.points.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </motion.li>
      ))}
    </ol>
  );
}

const cardColors = ["bg-sun text-ink", "bg-paper text-ink", "bg-[#2f4bd8] text-paper", "bg-paper text-ink", "bg-sun text-ink"];

function CredentialFace({ i }: { i: number }) {
  const c = credentials[i];
  return (
    <div className={`flex aspect-[3/4] w-full flex-col justify-between rounded-2xl p-6 ${cardColors[i]}`}>
      <p className="font-medium">{c.kind}</p>
      <div>
        <h3 className="text-2xl leading-tight font-semibold tracking-tight">{c.title}</h3>
        <p className="mt-3 border-t border-current/25 pt-3">{c.by}</p>
        <p>{c.meta}</p>
      </div>
    </div>
  );
}

function FanCard({ i, open }: { i: number; open: MotionValue<number> }) {
  const d = i - 2;
  const x = useTransform(open, (v) => `${d * 88 * v - 50}%`);
  const y = useTransform(open, (v) => Math.abs(d) ** 1.8 * 34 * v);
  const rotate = useTransform(open, (v) => d * 9 * v + d * 2 * (1 - v));
  return (
    <motion.li className="absolute top-6 left-1/2 w-66 hover:z-10" style={{ x, y, rotate }}>
      <motion.div whileHover={{ y: -22 }} transition={{ type: "spring", stiffness: 260, damping: 20 }}>
        <CredentialFace i={i} />
      </motion.div>
    </motion.li>
  );
}

/** Desktop: a deck that fans open on scroll. Phone: a swipeable row. */
export function Credentials() {
  const ref = useRef<HTMLUListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 95%", "start 30%"] });
  const open = useSpring(scrollYProgress, { stiffness: 90, damping: 22 });
  return (
    <>
      <ul ref={ref} className="relative hidden h-[34rem] xl:block">
        {credentials.map((c, i) => <FanCard key={c.title} i={i} open={open} />)}
      </ul>
      <ul className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 py-6 [scrollbar-width:none] sm:scroll-px-8 sm:px-8 xl:hidden">
        {credentials.map((c, i) => (
          <motion.li
            key={c.title}
            className="w-60 shrink-0 snap-start"
            initial={{ opacity: 0, rotate: 8, y: 40 }}
            whileInView={{ opacity: 1, rotate: i % 2 ? 1.5 : -1.5, y: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 140, damping: 18 }}
          >
            <CredentialFace i={i} />
          </motion.li>
        ))}
      </ul>
    </>
  );
}

const RIBBON = "M-60 250 C 260 250 420 90 740 90 S 1180 330 1500 300";
const phrase = "Voice agents ✦ Chatbots ✦ Automation ✦ Full products ✦ SEO and AEO ✦ ";

/** Yellow ribbon with text that travels along the curve. */
export function Ribbon() {
  const box = useRef<HTMLDivElement>(null);
  const unit = useRef<SVGTextElement>(null);
  const path = useRef<SVGTextPathElement>(null);
  const inView = useInView(box);
  const reduce = useReducedMotion();
  const pos = useRef(0);
  useAnimationFrame((_, delta) => {
    if (!inView || reduce) return;
    const len = unit.current?.getComputedTextLength() ?? 0;
    if (!len) return;
    pos.current = (pos.current + Math.min(delta, 50) * 0.09) % len;
    path.current?.setAttribute("startOffset", String(-pos.current));
  });
  const text = "text-[64px] font-medium tracking-tight";
  return (
    <div ref={box} className="overflow-hidden" aria-hidden>
      <svg viewBox="0 0 1440 400" className="relative left-1/2 block w-full min-w-[56rem] -translate-x-1/2">
        <path id="ribbon" d={RIBBON} fill="none" stroke="var(--color-sun)" strokeWidth="130" />
        <text ref={unit} className={text} style={{ whiteSpace: "pre" }} visibility="hidden">{phrase}</text>
        <text className={text} dy="22" fill="var(--color-ink)" style={{ whiteSpace: "pre" }}>
          <textPath ref={path} href="#ribbon">{phrase.repeat(3)}</textPath>
        </text>
      </svg>
    </div>
  );
}
