"use client";

import { Volume2, VolumeX } from "lucide-react";
import { useEffect, useSyncExternalStore } from "react";

const KEY = "click-sound";
const listeners = new Set<() => void>();
let on: boolean | null = null;

function isOn() {
  if (on === null) {
    try {
      on = localStorage.getItem(KEY) !== "off";
    } catch {
      on = true;
    }
  }
  return on;
}

function setOn(value: boolean) {
  on = value;
  try {
    localStorage.setItem(KEY, value ? "on" : "off");
  } catch {}
  listeners.forEach((l) => l());
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => void listeners.delete(l);
};

let ctx: AudioContext | null = null;

/** Two short, quiet notes, made in the browser so there is no audio file to load. */
function tick() {
  try {
    ctx ??= new AudioContext();
    void ctx.resume();
    const t = ctx.currentTime;
    [620, 930].forEach((hz, i) => {
      const osc = ctx!.createOscillator();
      const gain = ctx!.createGain();
      const at = t + i * 0.045;
      osc.type = "sine";
      osc.frequency.setValueAtTime(hz, at);
      gain.gain.setValueAtTime(0.0001, at);
      gain.gain.exponentialRampToValueAtTime(0.05, at + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.11);
      osc.connect(gain).connect(ctx!.destination);
      osc.start(at);
      osc.stop(at + 0.12);
    });
  } catch {}
}

export function SoundToggle() {
  const active = useSyncExternalStore(subscribe, isOn, () => true);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (isOn() && e.target instanceof Element && e.target.closest("a, button, summary")) tick();
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  const Icon = active ? Volume2 : VolumeX;
  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label="Click sounds"
      title={active ? "Turn click sounds off" : "Turn click sounds on"}
      onClick={() => setOn(!active)}
      className="grid size-12 place-items-center rounded-full border border-line text-mist transition-colors duration-300 hover:border-sun hover:text-sun"
    >
      <Icon className="size-5" aria-hidden />
    </button>
  );
}
