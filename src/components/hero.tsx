"use client";

import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import type { Tech } from "@/lib/tech";
import { PillLink, TechIcon } from "./ui";

const ease = [0.22, 1, 0.36, 1] as const;
const spring = { stiffness: 90, damping: 18 };
const lines = ["I build AI that", "answers the phone."];
const stats = [
  { big: "7 products", small: "delivered at Cegura Technologies" },
  { big: "3+ years", small: "freelancing for US and UK clients" },
];

function Orbit({ items, size, reverse }: { items: Tech[]; size: string; reverse?: boolean }) {
  const spin = reverse ? "animate-orbit-back" : "animate-orbit";
  const unspin = reverse ? "animate-orbit" : "animate-orbit-back";
  return (
    <div className="absolute top-0 left-1/2 -translate-1/2" style={{ width: size, height: size }}>
      <div className={`size-full rounded-full border border-line/70 ${spin}`}>
        {items.map((t, i) => {
          const a = (i / items.length) * Math.PI * 2;
          return (
            <div
              key={t.name}
              className="absolute -translate-1/2"
              style={{ left: `${(50 + 50 * Math.cos(a)).toFixed(3)}%`, top: `${(50 + 50 * Math.sin(a)).toFixed(3)}%` }}
            >
              <div className={`grid size-11 place-items-center rounded-xl border border-line bg-panel sm:size-15 sm:rounded-2xl ${unspin}`}>
                <TechIcon path={t.path} color={t.color} className="size-5 sm:size-7" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function Hero({ tech }: { tech: Tech[] }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 90]);
  const photoScale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1, 1.1]);
  const ringY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -110]);
  const cardY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -80]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-1, 1], [-7, 7]), spring);
  const rotateX = useSpring(useTransform(my, [-1, 1], [4, -4]), spring);
  const shift = useSpring(useTransform(mx, [-1, 1], [-14, 14]), spring);
  const ringShift = useSpring(useTransform(mx, [-1, 1], [18, -18]), spring);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden pt-28 sm:pt-32"
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse") return;
        mx.set((e.clientX / window.innerWidth) * 2 - 1);
        my.set((e.clientY / window.innerHeight) * 2 - 1);
      }}
    >
      <div className="shell relative z-10 text-center">
        <h1 className="text-display leading-[0.98] font-bold tracking-[-0.045em]">
          {lines.map((line, i) => (
            <span key={line} className="-mb-[0.16em] block overflow-hidden pb-[0.2em]">
              <motion.span
                className="block"
                initial={{ y: "125%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1, ease, delay: 0.1 + i * 0.12 }}
              >
                {line}{" "}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease, delay: 0.45 }}>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-mist sm:text-lg">
            I&apos;m Jagruti Bawiskar, an AI engineer in Mumbai. I make voice agents, chatbots and automations, plus the backend, web app and SEO around them.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <PillLink href="/#work">View work</PillLink>
            <PillLink href="/#contact" quiet>Start a project</PillLink>
          </div>
        </motion.div>
      </div>

      <div className="relative mx-auto mt-6 h-[25rem] max-w-7xl sm:mt-4 sm:h-[34rem]" style={{ perspective: 1200 }}>
        {/* Voice rings and tools orbit behind the portrait */}
        <motion.div className="absolute inset-x-0 top-[62%] h-0" style={{ y: ringY, x: ringShift }} aria-hidden>
          <motion.div initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.4, ease, delay: 0.3 }}>
            {[0, 2, 4].map((d) => (
              <span
                key={d}
                className="absolute -top-[21rem] left-1/2 -ml-[21rem] size-[42rem] animate-ripple rounded-full border border-sun/50 motion-reduce:opacity-0"
                style={{ animationDelay: `-${d}s` }}
              />
            ))}
            <Orbit items={tech.slice(0, 5)} size="clamp(20rem, 42vw, 30rem)" />
            <Orbit items={tech.slice(5, 11)} size="clamp(29rem, 60vw, 40rem)" reverse />
          </motion.div>
        </motion.div>

        <motion.div className="absolute inset-0 flex justify-center" style={{ y: photoY, scale: photoScale, originY: 1 }}>
          <motion.div
            className="h-full"
            initial={{ opacity: 0, y: 160 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.3, ease, delay: 0.25 }}
          >
            <motion.div className="relative h-full w-[19rem] sm:w-[27rem]" style={{ rotateY, rotateX, x: shift }}>
              <Image
                src="/jagruti-cutout.webp"
                alt="Jagruti Bawiskar in a navy suit and white shirt"
                fill
                preload
                sizes="(min-width: 640px) 432px, 304px"
                className="object-cover object-top"
              />
            </motion.div>
          </motion.div>
        </motion.div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-linear-to-t from-ink to-transparent" />

        <motion.div className="shell absolute inset-x-0 top-[44%] hidden justify-between lg:flex" style={{ y: cardY }}>
          {stats.map((s, i) => (
            <motion.div
              key={s.big}
              className={`self-start rounded-2xl border border-line bg-panel px-6 py-5 ${i ? "mt-20" : ""}`}
              initial={{ opacity: 0, x: i ? 50 : -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, ease, delay: 0.8 + i * 0.15 }}
            >
              <p className="text-4xl font-medium tracking-tight text-sun">{s.big}</p>
              <p className="mt-1">{s.small}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <div className="shell relative grid grid-cols-2 gap-3 lg:hidden">
        {stats.map((s) => (
          <div key={s.big} className="rounded-2xl border border-line bg-panel px-4 py-4">
            <p className="text-2xl font-medium tracking-tight text-sun">{s.big}</p>
            <p className="mt-1 text-sm">{s.small}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
