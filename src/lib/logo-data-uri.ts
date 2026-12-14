import { readFile } from "node:fs/promises";
import path from "node:path";

/** Reads one of the logo SVGs in /public as a data URI for ImageResponse. */
export async function logoDataUri(file: "logo.svg" | "logo-light.svg" | "icon.svg" | "icon-square.svg"): Promise<string> {
  const svg = await readFile(path.join(process.cwd(), "public", file));
  return `data:image/svg+xml;base64,${svg.toString("base64")}`;
}
