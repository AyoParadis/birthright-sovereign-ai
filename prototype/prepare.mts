import { mkdir, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";

const revision = "751bff37182d3f1213fa05d7196b954e230abad9";
const files = {
  "config.json": "72147e4ff4426ebedbfa2146c4a0999def51a313",
  "tokenizer.json": "c17ed520ed8438736732a54957a69306b8822215",
  "tokenizer_config.json": "37fca74771bc76a8e01178ce3a6055a0995f8093",
  "onnx/model_quantized.onnx":
    "afdb6f1a0e45b715d0bb9b11772f032c399babd23bfc31fed1c170afc848bdb1",
};
await mkdir("models/encoder/onnx", { recursive: true });
for (const [file, hash] of Object.entries(files)) {
  const response = await fetch(
    "https://huggingface.co/Xenova/all-MiniLM-L6-v2/resolve/" +
      revision +
      "/" +
      file,
    { signal: AbortSignal.timeout(120000) },
  );
  if (!response.ok)
    throw new Error(file + " download failed: " + response.status);
  const bytes = Buffer.from(await response.arrayBuffer());
  const digest =
    hash.length === 64
      ? createHash("sha256")
      : createHash("sha1").update("blob " + bytes.length + "\0");
  if (digest.update(bytes).digest("hex") !== hash)
    throw new Error(file + " checksum mismatch");
  await writeFile("models/encoder/" + file, bytes);
  console.log("Verified", file);
}
