import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

/* Required by output: "export" — generate this once at build time. */
export const dynamic = "force-static";

/**
 * Link preview. This is the first thing anyone sees when the site gets shared,
 * so it uses the real display face and the real hero line rather than a
 * generic card.
 */

export const alt = "The Mark — Good ideas deserve a great digital experience.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const PAPER = "#ecebe6";
const INK = "#22292a";
const MARK = "#2732fa";

export default async function OpengraphImage() {
  const display = await readFile(
    join(process.cwd(), "assets/BricolageGrotesque-ExtraBold.ttf")
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: PAPER,
          color: INK,
          padding: "68px 72px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: 8,
              background: MARK,
              display: "flex",
            }}
          />
          <div
            style={{
              fontSize: 22,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: "#6d7674",
              display: "flex",
            }}
          >
            The Mark — Digital product design studio
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontFamily: "Bricolage",
            fontSize: 92,
            lineHeight: 1.02,
            letterSpacing: -4,
          }}
        >
          <div style={{ display: "flex" }}>Good ideas deserve</div>
          <div style={{ display: "flex" }}>a great digital</div>
          <div style={{ display: "flex" }}>
            experience
            <span style={{ color: MARK }}>.</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 30,
            fontSize: 21,
            letterSpacing: 2,
            textTransform: "uppercase",
            color: "#6d7674",
            borderTop: "1px solid rgba(34,41,42,0.16)",
            paddingTop: 26,
          }}
        >
          <div style={{ display: "flex" }}>UX Strategy</div>
          <div style={{ display: "flex" }}>Product Design</div>
          <div style={{ display: "flex" }}>UI Design</div>
          <div style={{ display: "flex" }}>Websites</div>
          <div style={{ display: "flex" }}>Mobile Apps</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Bricolage", data: display, style: "normal", weight: 800 }],
    }
  );
}
