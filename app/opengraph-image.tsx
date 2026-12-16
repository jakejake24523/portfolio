import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { profile } from "@/data/profile";

// The preview picture shown when the site link is shared (Facebook, Messenger, LinkedIn…).
// Built at deploy time from data/profile.ts, so it updates when your details change.

export const alt = `${profile.name} — ${profile.roles[0]}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const avatar = profile.avatar
  ? `data:image/png;base64,${(await readFile(join(process.cwd(), "public", profile.avatar))).toString("base64")}`
  : "";

// Fixed, hand-placed "stars" so the image is the same on every build
const STARS = [
  [60, 80, 3], [180, 40, 2], [320, 110, 2], [520, 60, 3], [700, 30, 2], [880, 90, 2], [1120, 50, 3],
  [90, 300, 2], [40, 520, 3], [210, 580, 2], [420, 560, 2], [640, 600, 3], [1150, 580, 2], [1040, 520, 2],
  [600, 200, 2], [470, 420, 2], [1160, 300, 2], [760, 470, 2],
] as const;

export default function Image() {
  const host = new URL(profile.siteUrl).host;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "linear-gradient(135deg, #030412 0%, #010106 55%, #0a0314 100%)",
          color: "#e8eaf6",
          fontFamily: "sans-serif",
        }}
      >
        {/* aurora glows */}
        <div style={{ position: "absolute", top: -220, left: -160, width: 700, height: 700, borderRadius: 9999, display: "flex", background: "radial-gradient(circle, rgba(45,212,191,0.22), transparent 65%)" }} />
        <div style={{ position: "absolute", top: -120, right: -200, width: 760, height: 760, borderRadius: 9999, display: "flex", background: "radial-gradient(circle, rgba(139,92,246,0.28), transparent 65%)" }} />
        <div style={{ position: "absolute", bottom: -300, left: 360, width: 760, height: 760, borderRadius: 9999, display: "flex", background: "radial-gradient(circle, rgba(236,72,153,0.16), transparent 65%)" }} />

        {STARS.map(([x, y, r], i) => (
          <div key={i} style={{ position: "absolute", left: x, top: y, width: r, height: r, borderRadius: 9999, background: "rgba(220,225,255,0.8)", display: "flex" }} />
        ))}

        <div style={{ display: "flex", alignItems: "center", gap: 64, padding: "0 90px", width: "100%" }}>
          {/* text */}
          <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
            <div style={{ display: "flex", fontSize: 26, letterSpacing: 8, color: "#2dd4bf", textTransform: "uppercase" }}>Portfolio</div>
            <div
              style={{
                display: "flex",
                marginTop: 18,
                fontSize: 76,
                fontWeight: 700,
                lineHeight: 1.05,
                backgroundImage: "linear-gradient(100deg, #2dd4bf, #8b5cf6 50%, #ec4899)",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              {profile.name}
            </div>
            <div style={{ display: "flex", marginTop: 22, fontSize: 36, color: "#e8eaf6" }}>{profile.roles[0]}</div>
            <div style={{ display: "flex", marginTop: 10, fontSize: 26, color: "#8f95b8" }}>{profile.roles.slice(1).join("  ·  ")}</div>
            <div style={{ display: "flex", marginTop: 44, width: 120, height: 4, borderRadius: 4, background: "linear-gradient(90deg, #2dd4bf, #8b5cf6, #ec4899)" }} />
            <div style={{ display: "flex", marginTop: 22, fontSize: 26, color: "#8f95b8" }}>{host}</div>
          </div>

          {/* avatar in a gradient ring */}
          {avatar && (
            <div
              style={{
                display: "flex",
                width: 330,
                height: 330,
                borderRadius: 9999,
                padding: 6,
                background: "linear-gradient(135deg, #2dd4bf, #8b5cf6, #ec4899)",
                boxShadow: "0 0 80px rgba(139,92,246,0.55)",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse needs a plain <img> */}
              <img src={avatar} alt="" width={318} height={318} style={{ borderRadius: 9999, objectFit: "cover" }} />
            </div>
          )}
        </div>
      </div>
    ),
    size,
  );
}
