import { NextRequest, NextResponse } from "next/server";
import { buildDSpaceQuery, findKind, findLevel, findSubject, parseDSpaceResults } from "@/lib/catalogue";

const DEFAULT_DSPACE_API = "https://library.dare.co.zw/server/api";
const PAGE_SIZE = 12;
const MAX_PAGE = 500;

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const query = params.get("q")?.trim() ?? "";
  if (query.length > 160) return NextResponse.json({ error: "Please use a shorter search." }, { status: 400 });

  const page = Math.min(MAX_PAGE, Math.max(0, Math.trunc(Number(params.get("page"))) || 0));
  const dspaceQuery = buildDSpaceQuery({
    query,
    level: findLevel(params.get("level")),
    subject: findSubject(params.get("subject")),
    kind: findKind(params.get("type")),
  });

  const apiBase = (process.env.DARE_DSPACE_API_URL || DEFAULT_DSPACE_API).replace(/\/$/, "");
  const url = new URL(`${apiBase}/discover/search/objects`);
  url.searchParams.set("query", dspaceQuery);
  url.searchParams.set("dsoType", "item");
  url.searchParams.set("page", String(page));
  url.searchParams.set("size", String(PAGE_SIZE));
  url.searchParams.set("sort", dspaceQuery === "*" ? "dc.date.accessioned,DESC" : "score,DESC");

  try {
    const response = await fetch(url, {
      headers: { Accept: "application/hal+json, application/json" },
      next: { revalidate: 120 },
      signal: AbortSignal.timeout(9000),
    });
    if (!response.ok) {
      const mitigated = response.headers.get("x-vercel-mitigated");
      console.error(`DSpace search failed with ${response.status}${mitigated ? ` (blocked by Vercel firewall: ${mitigated})` : ""}`);
      return NextResponse.json({ error: "The DARE Digital Library is taking a break. Please try again shortly." }, { status: 502 });
    }
    return NextResponse.json({ ...parseDSpaceResults(await response.json()), page }, {
      headers: { "Cache-Control": "public, s-maxage=120, stale-while-revalidate=300" },
    });
  } catch (cause) {
    console.error("DSpace search failed", cause);
    return NextResponse.json({ error: "We could not reach the DARE Digital Library. Please try again later." }, { status: 503 });
  }
}
