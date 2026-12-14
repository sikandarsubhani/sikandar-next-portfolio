import { buildLlmsFullTxt } from "@/lib/llms";

export function GET(): Response {
  return new Response(buildLlmsFullTxt(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
