import { NextResponse, type NextRequest } from "next/server";
import { insights } from "@/data/insights";
import { sectors } from "@/data/sectors";

// With Cache Components, an unknown slug on a dynamic route streams the
// not-found page with a 200 status. Answer those with a real 404 up front.
const known: Record<string, Set<string>> = {
  sectors: new Set(sectors.map((s) => s.slug)),
  insights: new Set(insights.map((i) => i.slug)),
};

export function proxy(req: NextRequest) {
  const [, section, slug] = req.nextUrl.pathname.split("/");
  if (slug && known[section] && !known[section].has(slug)) {
    return NextResponse.rewrite(new URL("/404", req.url), { status: 404 });
  }
  return NextResponse.next();
}

export const config = { matcher: ["/sectors/:slug", "/insights/:slug"] };
