import { test } from "node:test";
import assert from "node:assert/strict";
import { createLibrary, loadEncoder } from "./library.mts";

test("the installed model finds a paraphrase", async () => {
  const encode = await loadEncoder();
  const library = createLibrary();
  const q = "How did we protect fruit during transport?";
  assert.equal((await library.query("Cam", q, "meaning", encode))[0]?.id, 3);
});
test("word search works without a model", async () => {
  const l = createLibrary();
  assert.deepEqual(
    (await l.query("Cam", "straw", "meaning")).map((r) => r.id),
    [0, 1],
  );
  assert.deepEqual(await l.query("Cam", "submarine", "words"), []);
});
test("only Jo can change sharing and the draft stays private", async () => {
  const l = createLibrary();
  assert.deepEqual(l.visible("unknown"), []);
  assert.equal(l.setShared("Cam", false), false);
  assert.equal(l.setShared("Jo", false), true);
  assert.deepEqual(await l.query("Cam", "sandy invitation", "words"), []);
  assert.equal((await l.query("Jo", "sandy invitation", "words")).length, 2);
  const inputs: string[] = [];
  await l.query("Cam", "orchard", "meaning", async (input) => {
    inputs.push(input);
    return [1];
  });
  assert.ok(!inputs.some((text) => /sandy|invitation/.test(text)));
  l.setShared("Jo", true);
  assert.deepEqual(
    (await l.query("Cam", "sandy invitation", "words")).map((r) => r.id),
    [0],
  );
});
test("discard a search if sharing changes while the model runs", async () => {
  const l = createLibrary();
  const pending = l.query("Cam", "soil", "meaning", async () => [1]);
  l.setShared("Jo", false);
  assert.deepEqual(await pending, []);
});
