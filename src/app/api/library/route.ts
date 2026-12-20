import { NextRequest, NextResponse } from "next/server";

const DEFAULT_DSPACE_API = "https://library.dare.co.zw/server/api";
const ALLOWED_SIZES = new Set([12, 24, 48]);

type DSpaceMetadataValue = { value?: string; language?: string | null };
type DSpaceObject = {
  uuid?: string;
  name?: string;
  metadata?: Record<string, DSpaceMetadataValue[] | DSpaceMetadataValue | undefined>;
  _links?: { self?: { href?: string } };
};
type SearchObject = { indexableObject?: DSpaceObject; hitHighlights?: unknown };

function metadataValue(item: DSpaceObject, key: string): string {
  const raw = item.metadata?.[key];
  if (Array.isArray(raw)) return raw.map((entry) => entry?.value).filter(Boolean).join("; ");
  return raw?.value ?? "";
}

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("q")?.trim() ?? "";
  const level = request.nextUrl.searchParams.get("level")?.trim() ?? "";
  const subject = request.nextUrl.searchParams.get("subject")?.trim() ?? "";
  const page = Math.max(0, Number(request.nextUrl.searchParams.get("page") ?? 0) || 0);
  const requestedSize = Number(request.nextUrl.searchParams.get("size") ?? 12);
  const size = ALLOWED_SIZES.has(requestedSize) ? requestedSize : 12;

  if (query.length > 160 || level.length > 40 || subject.length > 80) {
    return NextResponse.json({ error: "Search filters are too long." }, { status: 400 });
  }

  const terms = [query, subject, level].filter(Boolean);
  const dspaceQuery = terms.length ? terms.join(" ") : "*";
  const apiBase = (process.env.DARE_DSPACE_API_URL || DEFAULT_DSPACE_API).replace(/\/$/, "");
  const url = new URL(`${apiBase}/discover/search/objects`);
  url.searchParams.set("query", dspaceQuery);
  url.searchParams.set("page", String(page));
  url.searchParams.set("size", String(size));
  url.searchParams.set("sort", "score,DESC");

  try {
    const response = await fetch(url, {
      headers: { Accept: "application/hal+json, application/json" },
      next: { revalidate: 120 },
      signal: AbortSignal.timeout(9000),
    });
    if (!response.ok) {
      return NextResponse.json(
        { error: "The DARE Digital Library is temporarily unavailable. Please try again shortly.", source: "DARE DSpace" },
        { status: 502 },
      );
    }

    const payload = await response.json();
    const searchObjects: SearchObject[] = payload?._embedded?.searchResult?._embedded?.objects ?? [];
    const results = searchObjects.flatMap(({ indexableObject }) => {
      if (!indexableObject) return [];
      const uuid = indexableObject.uuid ?? "";
      const title = metadataValue(indexableObject, "dc.title") || indexableObject.name || "Untitled resource";
      const handle = metadataValue(indexableObject, "dc.identifier.uri");
      return [{
        id: uuid || handle || title,
        uuid,
        title,
        authors: metadataValue(indexableObject, "dc.contributor.author") || metadataValue(indexableObject, "dc.creator"),
        date: metadataValue(indexableObject, "dc.date.issued"),
        subjects: metadataValue(indexableObject, "dc.subject"),
        description: metadataValue(indexableObject, "dc.description.abstract") || metadataValue(indexableObject, "dc.description"),
        handle,
        recordUrl: uuid ? `https://library.dare.co.zw/items/${encodeURIComponent(uuid)}` : handle || "https://library.dare.co.zw",
        source: "DARE Digital Library",
      }];
    });

    const total = Number(payload?.page?.totalElements ?? results.length);
    return NextResponse.json({
      results,
      total,
      page,
      pageSize: size,
      totalPages: Number(payload?.page?.totalPages ?? 1),
      source: "DARE Digital Library",
      updatedAt: new Date().toISOString(),
    }, {
      headers: { "Cache-Control": "public, s-maxage=120, stale-while-revalidate=300" },
    });
  } catch {
    return NextResponse.json(
      { error: "We could not reach the DARE Digital Library. Please try again later.", source: "DARE DSpace" },
      { status: 503 },
    );
  }
}
