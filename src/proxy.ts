import { NextResponse, type NextRequest } from "next/server";
import { getProject } from "@/data/projects";

/** Unknown case study slugs get a real 404 status instead of a 200 page that says "not found". */
export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split("/")[2];
  if (getProject(slug)) return NextResponse.next();
  return NextResponse.rewrite(new URL("/_missing", request.url), { status: 404 });
}

export const config = { matcher: "/work/:slug" };
