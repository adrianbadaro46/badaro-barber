import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name} — ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

export default async function OpenGraphImage() {
  const fontFile = await readFile(
    path.join(process.cwd(), "public/fonts/Anton-Regular.ttf"),
  );
  const anton = fontFile.buffer.slice(
    fontFile.byteOffset,
    fontFile.byteOffset + fontFile.byteLength,
  ) as ArrayBuffer;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          position: "relative",
          overflow: "hidden",
          backgroundColor: "#080808",
          padding: "64px 72px",
          color: "#ffffff",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -90,
            top: -90,
            width: 420,
            height: 420,
            borderRadius: "9999px",
            background: "rgba(255,212,0,0.12)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 0,
            bottom: 0,
            width: "100%",
            height: 6,
            backgroundColor: "#FFD400",
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 76,
                height: 76,
                backgroundColor: "#FFD400",
                color: "#080808",
                fontFamily: "Anton",
                fontSize: 44,
                letterSpacing: -2,
              }}
            >
              BB
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                fontFamily: "Anton",
                fontSize: 26,
                letterSpacing: 8,
              }}
            >
              <span>BADARO</span>
              <span style={{ color: "#FFD400", fontSize: 16, letterSpacing: 10 }}>
                BARBER
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              border: "1px solid rgba(255,212,0,0.45)",
              borderRadius: 999,
              padding: "12px 22px",
              color: "#FFD400",
              fontSize: 16,
              letterSpacing: 4,
            }}
          >
            BARBEARIA URBANA
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontFamily: "Anton",
              fontSize: 164,
              lineHeight: 0.82,
              letterSpacing: -2,
            }}
          >
            BADARO
          </div>
          <div
            style={{
              display: "flex",
              fontFamily: "Anton",
              fontSize: 164,
              lineHeight: 0.82,
              letterSpacing: -2,
              color: "#FFD400",
            }}
          >
            BARBER
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            borderTop: "1px solid rgba(255,255,255,0.18)",
            paddingTop: 22,
            fontSize: 22,
          }}
        >
          <span style={{ color: "rgba(255,255,255,0.72)" }}>
            Corte preciso. Atitude sem desculpas.
          </span>
          <span style={{ color: "#FFD400", letterSpacing: 3, fontSize: 16 }}>
            AGENDE PELO WHATSAPP
          </span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "Anton",
          data: anton,
          weight: 400,
          style: "normal",
        },
      ],
    },
  );
}
