import { projects } from "@/lib/projects";
import { services } from "@/lib/services";
import { faqs, site } from "@/lib/site";

export const dynamic = "force-static";

/** Plain-text summary for AI assistants. */
export function GET() {
  const body = [
    `# ${site.name}`,
    `> ${site.description}`,
    `## Services\n${services.map((s) => `- ${s.name}: ${s.answer}`).join("\n")}`,
    `## Projects\n${projects.map((p) => `- [${p.title}](${site.url}/work/${p.slug}): ${p.line}`).join("\n")}`,
    `## Questions\n${faqs.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}`,
    `## Contact\n- Email: ${site.email}\n- LinkedIn: ${site.linkedin}\n- GitHub: ${site.github}`,
  ].join("\n\n");
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
