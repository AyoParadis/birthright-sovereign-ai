import { test } from "node:test";
import assert from "node:assert/strict";
import { sources, search, resolve, comparison, demoApprovals } from "./example.mts";

const cases = [
  ["Jo", "dry spell", ["north", "south"]],
  ["Cam", "mulch", ["north", "south", "draft"]],
  ["Jo", "private trial", []],
  ["Jo", "wind turbine", []],
  ["visitor", "mulch", []],
] as const;
for (const [reader, question, expected] of cases) {
  test(reader + " asks about " + question, () => {
    const hits = search(sources, reader, question);
    assert.deepEqual(hits.map(hit => hit.id).sort(), [...expected].sort());
  });
}

test("withdrawal and correction while a request is running", () => {
  const rows = structuredClone(sources);
  const hits = search(rows, "Jo", "drought");
  rows[0].readers = [];
  rows[1].version++;
  assert.deepEqual(resolve(rows, "Jo", hits, ["north", "south", "draft"]), []);
});

test("unknown, irrelevant and malformed selections cannot add results", () => {
  const hits = search(sources, "Jo", "sandy");
  assert.deepEqual(resolve(sources, "Jo", hits, ["south", "draft", "invented"]), []);
  assert.deepEqual(resolve(sources, "Jo", hits, {id: "north"}), []);
  assert.equal(resolve(sources, "Jo", hits, ["north", "north"]).length, 1);
});

test("a comparison keeps both outcomes without disclosing the reader list", () => {
  const result = comparison(sources, "Jo", ["north", "south"], "Hill Farm", demoApprovals());
  assert.deepEqual(result.map(row => row.text), sources.slice(0, 2).map(row => row.text));
  assert.ok(result.every(row => !("readers" in row)));
});

test("sharing needs each contributor and the community, for the same recipient", () => {
  const approvals = demoApprovals();
  for (const removed of approvals) {
    const remaining = approvals.filter(item => item !== removed);
    assert.deepEqual(comparison(sources, "Jo", ["north", "south"], "Hill Farm", remaining), []);
  }
  assert.deepEqual(comparison(sources, "Jo", ["north", "south"], "Lake Farm", approvals), []);
  assert.deepEqual(comparison(sources, "visitor", ["north", "south"], "Hill Farm", approvals), []);
});

test("a correction or withdrawal blocks the whole comparison", () => {
  const rows = structuredClone(sources);
  const approved = demoApprovals();
  const share = () => comparison(rows, "Jo", ["north", "south"], "Hill Farm", approved);
  rows[0].version++;
  assert.deepEqual(share(), []);
  rows[0].version--;
  rows[1].readers = ["Cam"];
  assert.deepEqual(share(), []);
  assert.deepEqual(comparison(sources, "Jo", ["north"], "Hill Farm", approved), []);
});
