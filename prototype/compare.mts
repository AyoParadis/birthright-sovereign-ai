import { createLibrary, loadEncoder } from "./library.mts";
const cases: [string, number | null][] = [
  ["How did we keep moisture in the ground during drought?", 0],
  ["Did straw work on clay?", 1],
  ["How do neighbours measure stored rainwater?", 2],
  ["How did we protect fruit during transport?", 3],
  ["How did volunteers locate trees?", 4],
  ["When should we use solar electricity?", 5],
  ["What helped participants with low vision?", 6],
  ["How did people overcome language barriers?", 7],
  ["How could we tell where the tomatoes came from?", 8],
  ["How did we pass on lessons between shifts?", 9],
  ["How much did the solar panels cost?", null],
  ["Who repaired the fishing boat?", null],
];
const library = createLibrary();
const encode = await loadEncoder();
for (const mode of ["words", "meaning"]) {
  let found = 0,
    unsupported = 0,
    falseMatches = 0;
  for (const [question, id] of cases) {
    const rows = await library.query("Cam", question, mode, encode);
    if (id === null) {
      unsupported++;
      if (rows.length) falseMatches++;
    } else if (rows.some((row) => row.id === id)) found++;
    console.log(
      mode,
      question,
      rows.map((row) => row.title),
    );
  }
  console.log(
    mode,
    "expected source in top three",
    found,
    "of",
    cases.length - unsupported,
    "returned sources for unsupported questions",
    falseMatches,
    "of",
    unsupported,
  );
}
