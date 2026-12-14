import { ImageResponse } from "next/og";
import { logoDataUri } from "@/lib/logo-data-uri";
import { SITE } from "@/data/site";

export const alt = `${SITE.name}, full-stack engineer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const logo = await logoDataUri("logo-light.svg");
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0b0b0c",
          color: "#efeeea",
          padding: 72,
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 26,
            letterSpacing: 4,
            textTransform: "uppercase",
          }}
        >
          <span>Full-stack engineer</span>
          <span style={{ color: "#ff3b1d" }}>Open to remote</span>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logo} alt="" width={680} height={389} />
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 3, textTransform: "uppercase" }}>
          Architecture / Security / Performance / Leadership
        </div>
      </div>
    ),
    size,
  );
}
