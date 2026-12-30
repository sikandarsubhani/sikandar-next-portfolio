import { readFile } from "node:fs/promises";
import path from "node:path";

/** Reads an SVG in /public as a data URI for ImageResponse. */
export async function svgDataUri(file: "logo-light.svg" | "icon-square.svg" | "drawings/avatar.svg"): Promise<string> {
  const svg = await readFile(path.join(process.cwd(), "public", file));
  return `data:image/svg+xml;base64,${svg.toString("base64")}`;
}
