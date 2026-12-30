import { ImageResponse } from "next/og";
import { svgDataUri } from "@/lib/svg-data-uri";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
  const icon = await svgDataUri("icon-square.svg");
  return new ImageResponse(
    (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={icon} alt="" width={180} height={180} />
    ),
    size,
  );
}
