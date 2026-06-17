import fs from "node:fs";
import path from "node:path";

const sourcePath = path.join(process.cwd(), "out/live-test/starkville_udc_top_level.json");
const outPath = path.join(process.cwd(), "src/data/udc-source.json");

const payload = JSON.parse(fs.readFileSync(sourcePath, "utf8"));

function compactExcerpt(text, keyword) {
  const lower = text.toLowerCase();
  const index = lower.indexOf(keyword);
  if (index === -1) return null;
  const start = Math.max(0, index - 100);
  const end = Math.min(text.length, index + 360);
  return text.slice(start, end).replace(/\s+/g, " ").trim();
}

const records = payload.records.map((record) => {
  const text = String(record.text || "");
  const excerpts = [];

  for (const keyword of ["driveway", "parking", "site plan", "stormwater", "permit", "sign"]) {
    const excerpt = compactExcerpt(text, keyword);
    if (excerpt && !excerpts.includes(excerpt)) excerpts.push(excerpt);
    if (excerpts.length >= 5) break;
  }

  return {
    id: record.id,
    title: record.title,
    url: record.url,
    textLength: text.length,
    childLinkCount: record.child_links?.length ?? 0,
    excerpts: excerpts.length > 0 ? excerpts : [text.slice(0, 360).replace(/\s+/g, " ").trim()],
  };
});

const compact = {
  sourceUrl: payload.source_url,
  generatedAt: payload.generated_at,
  recordCount: records.length,
  records,
};

fs.writeFileSync(outPath, `${JSON.stringify(compact, null, 2)}\n`);
console.log(`Wrote ${outPath}`);
