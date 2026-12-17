import { env, pipeline } from "@huggingface/transformers";
import { resolve } from "node:path";

env.allowRemoteModels = false;
env.localModelPath = resolve("models") + "/";
env.useFSCache = false;
const data = [
  [
    "2023-08-03",
    "Jo",
    "Keeping water in sandy soil",
    "After a dry summer, we covered the sandy beds with straw. The soil stayed damp for longer between watering days.",
  ],
  [
    "2024-06-02",
    "Cam",
    "Straw on clay",
    "We tried the same straw cover on clay soil. The beds were already damp and we saw no improvement.",
  ],
  [
    "2025-03-19",
    "Jo",
    "Rainwater readings",
    "We added a second mark to the water tank. Two neighbours can now compare weekly readings without guessing the level.",
  ],
  [
    "2025-08-11",
    "Cam",
    "The pear harvest",
    "Our early pears bruised in the deep crates. Shallow trays kept the fruit in better condition on the journey to market.",
  ],
  [
    "2025-11-02",
    "Jo",
    "Learning the orchard route",
    "A map made with the harvest crew helped new volunteers find the fruit trees. We missed fewer rows during picking.",
  ],
  [
    "2026-01-03",
    "Cam",
    "Winter power use",
    "The shared workshop uses the most electricity after sunset. We moved some work to daylight hours when our solar panels produce more.",
  ],
  [
    "2026-02-14",
    "Jo",
    "Making meetings accessible",
    "Printed plans with large labels helped neighbours with poor eyesight follow the workshop.",
  ],
  [
    "2026-03-22",
    "Cam",
    "Three languages in one room",
    "We paired new residents with volunteer interpreters. People could ask questions in their own language during meetings.",
  ],
  [
    "2026-04-04",
    "Jo",
    "Saving seeds",
    "We labelled the seed envelopes with the date, bed and variety. We could trace which tomatoes came from last year’s plants.",
  ],
  [
    "2026-05-01",
    "Cam",
    "Learning from mistakes",
    "At the end of each workday we wrote down one thing that went wrong. That helped the next shift avoid repeating our mistakes.",
  ],
  [
    "2026-06-03",
    "Jo",
    "Private draft",
    "Draft invitation for the orchard team. I haven’t agreed to share this yet.",
  ],
] as const;

export function createLibrary() {
  let shared = true;
  let revision = 0;
  const rows = data.map(([date, author, title, text], id) => ({
    id,
    author,
    date,
    title,
    text,
  }));
  function visible(reader: string) {
    if (reader !== "Jo" && reader !== "Cam") return [];
    return rows.filter(
      (r) => r.author === reader || (r.id !== 10 && (r.id !== 0 || shared)),
    );
  }
  return {
    visible,
    get shared() {
      return shared;
    },
    setShared(reader: string, value: boolean) {
      if (reader !== "Jo" || typeof value !== "boolean") return false;
      shared = value;
      revision++;
      return true;
    },
    async query(
      reader: string,
      question: string,
      mode: string,
      encode?: Encoder,
    ) {
      const expected = revision;
      const candidates = visible(reader);
      if (!question.trim()) return candidates;
      const words = new Set(question.toLowerCase().match(/[\p{L}]{4,}/gu));
      const q = mode === "meaning" && encode ? await encode(question) : null;
      const ranked = [];
      for (const row of candidates) {
        const text = row.title + " " + row.text;
        const tokens = new Set(text.toLowerCase().match(/[\p{L}]{4,}/gu));
        let score = [...words].filter((word) => tokens.has(word)).length;
        if (q && encode) {
          const vector = await encode(text, true);
          score = q.reduce((sum, v, i) => sum + v * vector[i], 0);
        }
        if (score >= (q ? 0.32 : 1)) ranked.push({ row, score });
      }
      if (expected !== revision) return [];
      return ranked
        .sort((a, b) => b.score - a.score)
        .slice(0, 3)
        .map((hit) => hit.row);
    },
  };
}

export type Encoder = (input: string, cache?: boolean) => Promise<number[]>;
export async function loadEncoder(): Promise<Encoder> {
  const model = await pipeline("feature-extraction", "encoder", {
    dtype: "q8",
    local_files_only: true,
  });
  const cache = new Map<string, number[]>();
  return async (input, keep = false) => {
    if (cache.has(input)) return cache.get(input)!;
    const output = await model(input, { pooling: "mean", normalize: true });
    const result = Array.from(output.data) as number[];
    if (keep) cache.set(input, result);
    return result;
  };
}
