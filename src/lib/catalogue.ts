// School catalogue vocabulary and DSpace search helpers. Kept free of framework code so it can be tested directly.

export const ALL_LEVELS = "All levels";
export const ALL_SUBJECTS = "All subjects";

type Option = { name: string; terms: string[] };

const oLevel = ["O Level", "Ordinary Level"];
const aLevel = ["A Level", "Advanced Level"];

export const LEVELS: Option[] = [
  ...[1, 2, 3, 4, 5, 6, 7].map((n) => ({ name: `Grade ${n}`, terms: [`Grade ${n}`] })),
  { name: "Form 1", terms: ["Form 1"] },
  { name: "Form 2", terms: ["Form 2"] },
  { name: "Form 3", terms: ["Form 3", ...oLevel] },
  { name: "Form 4", terms: ["Form 4", ...oLevel] },
  { name: "Form 5", terms: ["Form 5", ...aLevel] },
  { name: "Form 6", terms: ["Form 6", ...aLevel] },
];

export const SUBJECTS: Option[] = [
  { name: "Mathematics", terms: ["Mathematics", "Maths"] },
  { name: "Science", terms: ["Science", "Physics", "Chemistry", "Biology"] },
  { name: "Combined Science", terms: ["Combined Science", "Integrated Science"] },
  { name: "Physics", terms: ["Physics"] },
  { name: "Chemistry", terms: ["Chemistry"] },
  { name: "Biology", terms: ["Biology"] },
  { name: "English", terms: ["English"] },
  { name: "Shona", terms: ["Shona", "ChiShona"] },
  { name: "Ndebele", terms: ["Ndebele", "IsiNdebele"] },
  { name: "Heritage & History", terms: ["Heritage Studies", "Heritage", "History"] },
  { name: "Geography", terms: ["Geography"] },
  { name: "Agriculture", terms: ["Agriculture"] },
  { name: "ICT", terms: ["ICT", "Computer Science", "Information Technology"] },
  { name: "Creative Arts", terms: ["Creative Arts", "Visual Arts", "Music", "Drama"] },
  { name: "Business & Accounting", terms: ["Business Studies", "Accounting", "Commerce"] },
];

export type ResourceKind = Option & { slug: string; icon: string };
export const RESOURCE_KINDS: ResourceKind[] = [
  { slug: "textbooks", name: "Textbooks", icon: "📚", terms: ["textbook", "text book", "learner's book"] },
  { slug: "past-papers", name: "Past papers", icon: "✏️", terms: ["past paper", "past exam", "question paper", "examination paper", "marking scheme"] },
  { slug: "study-guides", name: "Study guides", icon: "🧭", terms: ["study guide", "revision", "notes"] },
  { slug: "story-books", name: "Story books", icon: "📖", terms: ["story", "stories", "storybook", "novel", "folktale"] },
];

// Older links used these names before the subjects were combined.
const SUBJECT_ALIASES: Record<string, string> = { "Heritage Studies": "Heritage & History", History: "Heritage & History" };

export function findLevel(name: string | null | undefined): string {
  return LEVELS.find((item) => item.name === name)?.name ?? "";
}
export function findSubject(name: string | null | undefined): string {
  const resolved = SUBJECT_ALIASES[name ?? ""] ?? name;
  return SUBJECTS.find((item) => item.name === resolved)?.name ?? "";
}
export function findKind(slug: string | null | undefined): string {
  return RESOURCE_KINDS.find((item) => item.slug === slug)?.slug ?? "";
}

export type SearchFilters = { query?: string; level?: string; subject?: string; kind?: string };

export function libraryHref(filters: SearchFilters, page = 0): string {
  const params = new URLSearchParams();
  if (filters.query?.trim()) params.set("q", filters.query.trim());
  if (filters.level) params.set("level", filters.level);
  if (filters.subject) params.set("subject", filters.subject);
  if (filters.kind) params.set("type", filters.kind);
  if (page > 0) params.set("page", String(page + 1));
  const search = params.toString();
  return search ? `/library?${search}` : "/library";
}

/** Remove Solr syntax: characters such as "(" make DSpace reject the whole search with a 422. */
export function cleanWords(input: string): string {
  return input
    .replace(/[^\p{L}\p{M}\p{N}'’\s]/gu, " ")
    .replace(/\b(AND|OR|NOT)\b/g, (word) => word.toLowerCase())
    .replace(/\s+/g, " ")
    .trim();
}

const anyOf = (terms: string[]) => `(${terms.map((term) => `"${term}"`).join(" OR ")})`;

export function buildDSpaceQuery(filters: SearchFilters): string {
  const parts: string[] = [];
  const words = cleanWords(filters.query ?? "");
  if (words) parts.push(`(${words})`);
  const subject = SUBJECTS.find((item) => item.name === filters.subject);
  const level = LEVELS.find((item) => item.name === filters.level);
  const kind = RESOURCE_KINDS.find((item) => item.slug === filters.kind);
  for (const option of [subject, level, kind]) if (option) parts.push(anyOf(option.terms));
  return parts.length ? parts.join(" AND ") : "*";
}

export type Resource = {
  id: string;
  title: string;
  authors: string;
  date: string;
  subjects: string;
  description: string;
  recordUrl: string;
};

type MetadataValue = { value?: string };
type DSpaceItem = { uuid?: string; name?: string; metadata?: Record<string, MetadataValue[] | undefined> };
type SearchObject = { indexableObject?: DSpaceItem; _embedded?: { indexableObject?: DSpaceItem } };
type PageInfo = { totalElements?: number; totalPages?: number };
type SearchPayload = {
  page?: PageInfo;
  _embedded?: { searchResult?: { page?: PageInfo; _embedded?: { objects?: SearchObject[] } } };
};

const LIBRARY_SITE = "https://library.dare.co.zw";

function metadata(item: DSpaceItem, key: string): string {
  return (item.metadata?.[key] ?? []).map((entry) => entry.value).filter(Boolean).join("; ");
}

/** DSpace 7+ nests both the items and the paging totals inside `_embedded.searchResult`. */
export function parseDSpaceResults(payload: SearchPayload): { results: Resource[]; total: number; totalPages: number } {
  const searchResult = payload?._embedded?.searchResult;
  if (!searchResult) throw new Error("Unexpected response from the DSpace search API.");
  const results = (searchResult._embedded?.objects ?? []).flatMap((entry) => {
    const item = entry._embedded?.indexableObject ?? entry.indexableObject;
    if (!item) return [];
    const title = metadata(item, "dc.title") || item.name || "Untitled resource";
    const handle = metadata(item, "dc.identifier.uri").split("; ").find((uri) => /^https?:\/\//.test(uri)) ?? "";
    return [{
      id: item.uuid || handle || title,
      title,
      authors: metadata(item, "dc.contributor.author") || metadata(item, "dc.creator"),
      date: metadata(item, "dc.date.issued"),
      subjects: metadata(item, "dc.subject"),
      description: metadata(item, "dc.description.abstract") || metadata(item, "dc.description"),
      recordUrl: item.uuid ? `${LIBRARY_SITE}/items/${encodeURIComponent(item.uuid)}` : handle || LIBRARY_SITE,
    }];
  });
  const page = searchResult.page ?? payload.page;
  return { results, total: page?.totalElements ?? results.length, totalPages: Math.max(1, page?.totalPages ?? 1) };
}
