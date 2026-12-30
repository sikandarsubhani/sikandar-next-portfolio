import { ImageResponse } from "next/og";
import { svgDataUri } from "@/lib/svg-data-uri";
import { SITE } from "@/data/site";

export const alt = `${SITE.name}, full-stack engineer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const [logo, avatar] = await Promise.all([
    svgDataUri("logo-light.svg"),
    svgDataUri("drawings/avatar.svg"),
  ]);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#123b2d",
          color: "#f4f7f3",
          padding: 72,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 32 }}>
          <span>APIFreaks and CurrencyFreaks</span>
          <span style={{ color: "#f2b635" }}>Works remotely</span>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logo} alt="" width={560} height={321} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={avatar} alt="" width={443} height={380} style={{ position: "absolute", right: 24, bottom: 0 }} />
        <div style={{ display: "flex", fontSize: 32 }}>
          {`Lead Engineer at JFreaks. ${SITE.location}.`}
        </div>
      </div>
    ),
    size,
  );
}
