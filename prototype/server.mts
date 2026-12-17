import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { build } from "esbuild";
import { createLibrary, loadEncoder } from "./library.mts";

const port = 43219;
const host = "127.0.0.1:" + port;
const library = createLibrary();
const encode = await loadEncoder().catch(() => {
  console.warn(
    "Word search only. Run npm run prepare-model and restart for meaning search.",
  );
  return undefined;
});
const js = await build({
  entryPoints: ["app.tsx"],
  bundle: true,
  write: false,
  jsx: "automatic",
  minify: true,
  define: { "process.env.NODE_ENV": '"production"' },
});
const assets = new Map<string, [string, Uint8Array]>([
  ["/", ["text/html; charset=utf-8", await readFile("index.html")]],
  ["/app.js", ["text/javascript", js.outputFiles[0].contents]],
  ["/style.css", ["text/css", await readFile("style.css")]],
  [
    "/inter.woff2",
    [
      "font/woff2",
      await readFile(
        "node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
      ),
    ],
  ],
]);
createServer(async (req, res) => {
  function send(
    status: number,
    body: string | Uint8Array,
    type = "text/plain",
  ) {
    res.writeHead(status, {
      "Content-Type": type,
      "Cache-Control": "no-store",
      "Content-Security-Policy":
        "default-src 'self'; frame-ancestors 'none'; form-action 'self'; base-uri 'none'",
      "X-Content-Type-Options": "nosniff",
    });
    res.end(body);
  }
  try {
    if (req.headers.host !== host) return send(403, "Use the printed address.");
    const asset = assets.get(req.url ?? "");
    if (asset && req.method === "GET") return send(200, asset[1], asset[0]);
    if (req.url !== "/library" || req.method !== "POST")
      return send(404, "Unknown page");
    if (
      req.headers.origin !== "http://" + host ||
      req.headers["content-type"] !== "application/json"
    )
      return send(403, "Open the app again.");
    let input = "";
    req.setEncoding("utf8");
    for await (const chunk of req) {
      input += chunk;
      if (input.length > 2048) return send(413, "Request too long");
    }
    const { reader, question, mode, shared } = JSON.parse(input);
    if (
      !["Jo", "Cam"].includes(reader) ||
      typeof question !== "string" ||
      question.length > 240 ||
      !["meaning", "words"].includes(mode)
    )
      return send(400, "Check the question.");
    if (shared !== undefined && !library.setShared(reader, shared))
      return send(403, "Only Jo can change this.");
    const rows = await library.query(reader, question, mode, encode);
    send(
      200,
      JSON.stringify({ rows, model: !!encode, shared: library.shared }),
      "application/json",
    );
  } catch {
    send(400, "Could not read the library. Try again.");
  }
}).listen(port, "127.0.0.1", () =>
  console.log("Birthright AI   http://" + host),
);
