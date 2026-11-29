import fs from "node:fs";
import path from "node:path";

const read = (file) => JSON.parse(fs.readFileSync(path.resolve(file), "utf8"));
const coreNodes = read("data/nodes.json");
const coreEdges = read("data/connections.json");
const coreSources = read("data/sources.json").sources || [];
const coreClaims = read("data/claims.json").claims || [];
const batchNames = ["006", "007", "008", "009", "010", "011", "012", "013", "014", "015", "016", "017", "018", "019", "020", "021", "022"];
const batches = batchNames.map((number) => read(`data/research-batches/batch-${number}.json`));
const nodeMap = new Map();
for (const node of [...coreNodes, ...batches.flatMap((batch) => [...(batch.nodes || []), ...(batch.updates || [])])]) nodeMap.set(node.id, { ...(nodeMap.get(node.id) || {}), ...node });
const nodes = [...nodeMap.values()];
const edges = [...coreEdges, ...batches.flatMap((batch) => batch.connections || [])];
const sources = [...coreSources, ...batches.flatMap((batch) => batch.sources || [])];
const claims = [...coreClaims, ...batches.flatMap((batch) => batch.claims || [])];
const unique = (values) => new Set(values).size;
const by = (items, key) => items.reduce((counts, item) => {
  const value = key(item) || "not recorded";
  counts[value] = (counts[value] || 0) + 1;
  return counts;
}, {});
const statuses = by(nodes, (node) => node.contentStatus);
const sourceClasses = by(sources, (source) => source.sourceClass);
const categoryRows = Object.entries(by(nodes, (node) => node.category))
  .map(([category, count]) => {
    const members = nodes.filter((node) => (node.category || "not recorded") === category);
    return { category, count, starter: members.filter((node) => node.contentStatus === "starter").length };
  })
  .sort((a, b) => b.starter - a.starter || b.count - a.count);
const genericDescriptions = nodes.filter((node) => node.contentStatus === "starter" && /introduces one part of .+?, a specialist area within .+?\./i.test(node.description || "")).length;
const wikiSearchLinks = nodes.filter((node) => /wikipedia\.org\/w\/index\.php\?search=/i.test(node.wiki || "")).length;
const missingFields = nodes.filter((node) => !node.id || !node.title || !node.category || !node.short || !node.description || !node.wiki).length;
const duplicateIds = nodes.length - unique(nodes.map((node) => node.id));
const duplicateSourceUrls = sources.length - unique(sources.map((source) => source.url));
const subjectIds = new Set(nodes.map((node) => node.id));
const sourceIds = new Set(sources.map((source) => source.id));
const claimsWithBrokenRefs = claims.filter((claim) => !subjectIds.has(claim.subjectId) || !Array.isArray(claim.sourceIds) || claim.sourceIds.some((id) => !sourceIds.has(id))).length;
const claimsByStatus = by(claims, (claim) => claim.reviewStatus);
const report = {
  subjects: nodes.length,
  collections: unique(nodes.map((node) => node.category)),
  relationships: edges.length,
  sourceRecords: sources.length,
  claims: claims.length,
  subjectEditorialStatuses: statuses,
  claimReviewStatuses: claimsByStatus,
  sourceClasses,
  starterTemplateDescriptions: genericDescriptions,
  WikipediaSearchOnlyLinks: wikiSearchLinks,
  subjectsMissingRequiredFields: missingFields,
  duplicateSubjectIds: duplicateIds,
  duplicateSourceUrls,
  claimsWithBrokenReferences: claimsWithBrokenRefs
};
console.log("THE CONNECTION · CONTENT QUALITY AUDIT");
console.log(JSON.stringify(report, null, 2));
console.log("\nNEXT 100 STARTER SUBJECTS FOR RESEARCH");
const starterBacklog = nodes
  .filter((node) => node.contentStatus === "starter")
  .sort((a, b) => (a.category || "").localeCompare(b.category || "") || (a.title || "").localeCompare(b.title || ""))
  .slice(0, 100);
for (const node of starterBacklog) {
  console.log(JSON.stringify({
    id: node.id,
    title: node.title,
    category: node.category,
    short: node.short,
    description: node.description,
    wiki: node.wiki
  }));
}
console.log("\nCOLLECTIONS WITH THE MOST STARTER CONTENT");
for (const row of categoryRows.slice(0, 20)) {
  console.log(`${row.category}: ${row.starter}/${row.count} starter subjects`);
}
if (missingFields || duplicateIds || duplicateSourceUrls || claimsWithBrokenRefs) {
  console.error("\nFAIL: structural content-quality checks found issues.");
  process.exitCode = 1;
} else {
  console.log("\nPASS: structural checks passed. Starter/template counts are reported transparently, not treated as verified content.");
}
