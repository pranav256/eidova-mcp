/**
 * Original Eidova guidance. The field shapes follow the published MCP
 * client's Principle and ReviewRule contracts, not its hosted content corpus.
 * Retrieval is local lexical ranking; no model, telemetry or network is used.
 */

import { loadContentLibrary, normalizeTopic, type ContentPrinciple, type ContentReviewRule } from './content-library.js';
import { resourcePath } from './resources.js';

export type Principle = ContentPrinciple;
export type PrincipleArea = Principle['area'];
export type PrincipleListItem = Pick<Principle, 'id' | 'title' | 'topic' | 'aliases'>;
export interface PrincipleSearchResult extends Principle { matchScore: number }
export type ReviewRule = ContentReviewRule;

export const GUIDANCE_PROVENANCE = {
  author: "Eidova contributors and authorized library owners",
  source: "Editable local library; original seed guidance and owner-managed imports",
  license: "MIT for the original seed; retain the rights of imported material",
  retrieval: "lexical",
  limitations: "General engineering guidance; validate decisions with real users and rendered evidence. Automated checks do not certify accessibility.",
} as const;

const library = await loadContentLibrary(process.env.EIDOVA_CONTENT_LIBRARY ?? resourcePath('content/library.json'));
const corpus: Principle[] = library.principles;
const reviewCorpus: ReviewRule[] = library.reviewRules;

// Keep the seed data private and return copies so a caller cannot alter the
// guidance seen by the next client in a shared, long-lived process.
export const principles: readonly Principle[] = Object.freeze(corpus.map(entry => Object.freeze({ ...entry, aliases: Object.freeze([...entry.aliases]) as unknown as string[] })));
export const reviewRules: readonly ReviewRule[] = Object.freeze(reviewCorpus.map(entry => Object.freeze({ ...entry })));

const stopWords = new Set(["a", "an", "and", "are", "as", "at", "be", "by", "for", "from", "how", "i", "in", "is", "it", "of", "on", "or", "the", "this", "to", "use", "with"]);
const terms = (value: string): string[] => [...new Set(value.normalize("NFKC").toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [])].filter(term => !stopWords.has(term));
const safeLimit = (limit: number): number => Number.isFinite(limit) ? Math.min(50, Math.max(0, Math.floor(limit))) : 5;
const copy = <T>(value: T): T => structuredClone(value);
const searchIndex = principles.map(entry => ({
  entry,
  topic: normalizeTopic(entry.topic),
  id: normalizeTopic(entry.id),
  normalizedAliases: new Set(entry.aliases.map(normalizeTopic)),
  title: new Set(terms(`${entry.topic} ${entry.title}`)),
  aliases: new Set(terms(entry.aliases.join(' '))),
  body: new Set(terms(entry.content)),
}));

export async function listPrinciples(area?: PrincipleArea): Promise<PrincipleListItem[]> {
  return principles.filter(entry => !area || entry.area === area).map(({ id, title, topic, aliases }) => ({ id, title, topic, aliases: [...aliases] }));
}

export async function getPrincipleByTopic(topic: string, area?: PrincipleArea): Promise<Principle | null> {
  const wanted = normalizeTopic(topic);
  if (!wanted) return null;
  const candidates = searchIndex.filter(({entry}) => !area || entry.area === area);
  const exact = candidates.find(entry => entry.topic === wanted || entry.id === wanted);
  if (exact) return copy(exact.entry);
  const matches = candidates.filter(entry => entry.normalizedAliases.has(wanted));
  // Ambiguous aliases without an area must not silently select another domain.
  return matches.length === 1 ? copy(matches[0].entry) : null;
}

export async function searchPrinciples(query: string, limit = 5, area?: PrincipleArea): Promise<PrincipleSearchResult[]> {
  const queryTerms = terms(query);
  if (!queryTerms.length || !safeLimit(limit)) return [];
  const normalizedQuery = normalizeTopic(query);
  const scored = searchIndex.filter(({entry}) => !area || entry.area === area).map(({entry,topic,normalizedAliases,title,aliases,body}) => {
    const exact = topic === normalizedQuery || normalizedAliases.has(normalizedQuery);
    let hitCount = 0;
    let weighted = 0;
    for (const term of queryTerms) {
      const hit = title.has(term) || aliases.has(term) || body.has(term);
      if (hit) hitCount += 1;
      weighted += title.has(term) ? 6 : aliases.has(term) ? 5 : body.has(term) ? 1 : 0;
    }
    const rank = exact ? 100 + weighted : weighted;
    const matchScore = exact ? 100 : Math.min(99, Math.round(60 * hitCount / queryTerms.length + 39 * weighted / (6 * queryTerms.length)));
    return { entry, rank, matchScore };
  }).filter(result => result.rank > 0).sort((a, b) => b.rank - a.rank || a.entry.id.localeCompare(b.entry.id));
  return scored.slice(0, safeLimit(limit)).map(({ entry, matchScore }) => ({ ...copy(entry), matchScore }));
}

export async function getReviewRules(category: string = "all"): Promise<ReviewRule[]> {
  return reviewRules.filter(entry => category === "all" || entry.category === category).map(entry => copy(entry));
}
