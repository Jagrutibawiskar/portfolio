import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Jagruti Bawiskar, AI Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const photo = await readFile(join(process.cwd(), "src/assets/og-portrait.png"), "base64");
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#06121f", color: "#f3f1ea", position: "relative" }}>
        <div style={{ position: "absolute", right: 60, top: 70, width: 520, height: 520, borderRadius: 260, background: "#ffcb2e" }} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/png;base64,${photo}`} alt="" width={504} height={630} style={{ position: "absolute", right: 68, bottom: 0 }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", paddingLeft: 72, width: 660 }}>
          <div style={{ fontSize: 76, lineHeight: 1.02, letterSpacing: -3 }}>I build AI that answers the phone.</div>
          <div style={{ fontSize: 32, marginTop: 32, color: "#ffcb2e" }}>Jagruti Bawiskar, AI Engineer</div>
        </div>
      </div>
    ),
    size,
  );
}
