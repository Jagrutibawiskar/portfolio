"use client";

import Link from "next/link";
import { motion, useReducedMotion, useSpring } from "motion/react";
import { useState, type ReactNode } from "react";
import { Arrow } from "./ui";

type Props = { href: string; type: string; title: string; line: string; children: ReactNode };

/** Project card. With a mouse, a yellow disc follows the pointer. */
export function WorkCard({ href, type, title, line, children }: Props) {
  const [on, setOn] = useState(false);
  const x = useSpring(0, { stiffness: 260, damping: 26 });
  const y = useSpring(0, { stiffness: 260, damping: 26 });
  const rotateX = useSpring(0, { stiffness: 160, damping: 20 });
  const rotateY = useSpring(0, { stiffness: 160, damping: 20 });
  const reduce = useReducedMotion();

  return (
    <Link
      href={href}
      className="group relative block rounded-card [perspective:1100px]"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        const px = e.clientX - r.left;
        const py = e.clientY - r.top;
        if (!reduce) {
          rotateY.set((px / r.width - 0.5) * 9);
          rotateX.set((0.5 - py / r.height) * 9);
        }
        if (on) {
          x.set(px);
          y.set(py);
        } else {
          x.jump(px);
          y.jump(py);
          setOn(true);
        }
      }}
      onPointerLeave={() => {
        setOn(false);
        rotateX.set(0);
        rotateY.set(0);
      }}
    >
      <motion.div
        className="rounded-card border border-line bg-panel p-3 transition-colors duration-300 group-hover:border-mist/60 sm:p-6"
        style={{ rotateX, rotateY }}
      >
      <div className="relative aspect-[5/3] overflow-hidden rounded-2xl bg-ink">
        <div className="relative size-full transition-[scale] duration-700 ease-out-quint group-hover:scale-[1.04]">{children}</div>
      </div>
      <div className="flex items-end justify-between gap-4 px-2 pt-6 pb-3">
        <div>
          <p className="text-sm text-sun">{type}</p>
          <h3 className="mt-1.5 text-2xl font-medium tracking-tight sm:text-3xl">{title}</h3>
          <p className="mt-2 max-w-md text-mist">{line}</p>
        </div>
        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-sun text-ink md:hidden">
          <Arrow />
        </span>
      </div>
      </motion.div>
      <motion.span className="pointer-events-none absolute top-0 left-0 z-10 hidden md:block" style={{ x, y }} aria-hidden>
        <motion.span
          className="-mt-12 -ml-12 grid size-24 place-items-center rounded-full bg-sun text-ink"
          initial={{ scale: 0 }}
          animate={{ scale: on ? 1 : 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 24 }}
        >
          <Arrow className="size-7" />
        </motion.span>
      </motion.span>
    </Link>
  );
}
