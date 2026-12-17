// MIT licensed. Fictional data only. Run with Node 24, no packages or network needed.
export type Source = {
  id: string;
  version: number;
  contributor: string;
  readers: string[];
  date: string;
  text: string;
};
export const sources: Source[] = [
  { id: "north", contributor: "Jo", version: 1, readers: ["Jo", "Cam"], date: "2026-03-04",
    text: "North plot, sandy soil. Mulch helped during the drought." },
  { id: "south", contributor: "Cam", version: 1, readers: ["Jo", "Cam"], date: "2026-03-08",
    text: "South plot, clay soil. Mulch made no difference during the drought." },
  { id: "draft", contributor: "Cam", version: 1, readers: ["Cam"], date: "2026-03-09",
    text: "Private drought and mulch trial. Waiting for a second reading." },
];

// A tiny phrase list makes this baseline repeatable without a model.
function terms(text: string) {
  return new Set(text.toLowerCase().replace(/\bdry spell\b/g, "drought")
    .match(/[a-z]+/g)?.filter(word => word.length > 3));
}

export function search(rows: Source[], reader: string, question: string) {
  const words = terms(question);
  return rows.filter(row => row.readers.includes(reader))
    .map(({id, version, text}) => ({
      id, version, text,
      score: [...terms(text)].filter(word => words.has(word)).length,
    }))
    .filter(hit => hit.score > 0)
    .sort((a, b) => b.score - a.score);
}

// Treat a model's selection as untrusted. Read current permissions and versions again.
export function resolve(rows: Source[], reader: string, hits: ReturnType<typeof search>, ids: unknown) {
  if (!Array.isArray(ids) || !ids.every(id => typeof id === "string")) return [];
  return hits.flatMap(hit => {
    const row = rows.find(row => row.id === hit.id);
    if (!row || !ids.includes(row.id) || row.version !== hit.version ||
        !row.readers.includes(reader)) return [];
    return [{id: row.id, contributor: row.contributor, date: row.date, text: row.text}];
  });
}

// These fictional approvals stand in for decisions read from a trusted server.
// The example checks the whole comparison, including the destination and versions.
export type Approval = {
  by: string;
  destination: string;
  sources: { id: string; version: number }[];
};

export function comparison(rows: Source[], reader: string, ids: string[], destination: string,
                           approvals: Approval[]) {
  if (!destination.trim() || !ids.length || new Set(ids).size !== ids.length) return [];
  const selected: Source[] = [];
  for (const id of ids) {
    const row = rows.find(source => source.id === id);
    if (!row?.readers.includes(reader)) return [];
    selected.push(row);
  }
  const required = new Set(["community", ...selected.map(row => row.contributor)]);
  for (const approval of approvals) {
    if (approval.destination === destination && approval.sources.length === selected.length &&
        selected.every((row, i) => row.id === approval.sources[i].id &&
          row.version === approval.sources[i].version)) {
      required.delete(approval.by);
    }
  }
  if (required.size) return [];
  return selected.map(({contributor, date, text}) => ({contributor, date, text}));
}

export function demoApprovals(): Approval[] {
  return ["Jo", "Cam", "community"].map(by => ({
    by, destination: "Hill Farm",
    sources: [{id: "north", version: 1}, {id: "south", version: 1}],
  }));
}

if (import.meta.main && process.argv[2] === "--sharing") {
  const rows = structuredClone(sources);
  const approvals = demoApprovals();
  const preview = () => comparison(rows, "Jo", ["north", "south"], "Hill Farm", approvals);
  console.log("Approved for Hill Farm", preview());
  rows[0].version++;
  rows[0].text = "North plot. New reading pending.";
  console.log("After correction", preview().length ? "Ready" : "Blocked until approved again");
  const original = comparison(sources, "Jo", ["north", "south"], "Hill Farm", approvals.slice(1));
  console.log("If Jo withdraws approval", original.length ? "Ready" : "Blocked");
} else if (import.meta.main) {
  const reader = "Jo";
  const question = process.argv.slice(2).join(" ") || "Did mulch help during the dry spell?";
  const hits = search(sources, reader, question);
  const result = resolve(sources, reader, hits, hits.map(hit => hit.id));
  console.log(result.length ? result : "No match");
}
