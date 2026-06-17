import sourceData from "@/data/udc-source.json";
export type SourceRecord = { id: string; title: string; url: string; textLength: number; childLinkCount: number; excerpts: string[] };
export const sourceSnapshot = sourceData as { sourceUrl: string; generatedAt: string; recordCount: number; records: SourceRecord[] };
export function searchSources(query: string): SourceRecord[] {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (terms.length === 0) return sourceSnapshot.records;
  return sourceSnapshot.records.map((record) => { const haystack = `${record.title} ${record.excerpts.join(" ")}`.toLowerCase(); const score = terms.reduce((sum, term) => sum + (haystack.includes(term) ? 1 : 0), 0); return { record, score }; }).filter((item) => item.score > 0).sort((a,b) => b.score - a.score || b.record.textLength - a.record.textLength).map((item) => item.record);
}
