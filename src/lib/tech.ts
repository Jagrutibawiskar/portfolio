import {
  siCloudflare, siDjango, siDocker, siFastapi, siMongodb, siN8n, siNextdotjs,
  siNodedotjs, siPostgresql, siPython, siRazorpay, siReact, siTypescript, siWhatsapp,
} from "simple-icons";

const pick = (i: { title: string; path: string; hex: string }, color?: string) => ({
  name: i.title,
  path: i.path,
  color: color ?? `#${i.hex}`,
});

export type Tech = ReturnType<typeof pick>;

// Some brand colours are lightened so they stay visible on the dark page.
export const tech: Tech[] = [
  pick(siPython, "#6BA6DC"), pick(siFastapi, "#1FB8A6"), pick(siReact), pick(siNextdotjs, "#F3F1EA"),
  pick(siN8n), pick(siWhatsapp), pick(siPostgresql, "#7C9BE8"), pick(siTypescript, "#5B9BE0"),
  pick(siDocker), pick(siNodedotjs, "#6CC24A"), pick(siMongodb), pick(siRazorpay, "#5C8DFF"),
  pick(siCloudflare), pick(siDjango, "#44B78B"),
];
