import { useEffect, useState, useRef } from "react";
import { createRoot } from "react-dom/client";

type Story = {
  id: number;
  title: string;
  text: string;
  author: string;
  date: string;
};
type Result = { rows: Story[]; shared: boolean; model: boolean };
const samples = [
  "How did we protect fruit during transport?",
  "What did we learn about straw?",
  "What helped people who speak different languages?",
];
function App() {
  const [reader, setReader] = useState("Cam");
  const [input, setInput] = useState("");
  const [question, setQuestion] = useState("");
  const [mode, setMode] = useState("meaning");
  const [result, setResult] = useState<Result>();
  const [error, setError] = useState(false);
  const [pending, setPending] = useState(true);
  const request = useRef(0);

  async function load(
    name = reader,
    query = question,
    method = mode,
    shared?: boolean,
  ) {
    const number = ++request.current;
    setReader(name);
    setQuestion(query);
    setMode(method);
    setPending(true);
    setError(false);
    setResult(undefined);
    try {
      const response = await fetch("/library", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          reader: name,
          question: query,
          mode: method,
          shared,
        }),
        signal: AbortSignal.timeout(12000),
      });
      if (!response.ok) throw Error();
      const data: Result = await response.json();
      if (number === request.current) {
        setResult(data);
        if (!data.model) setMode("words");
      }
    } catch {
      if (number === request.current) setError(true);
    } finally {
      if (number === request.current) setPending(false);
    }
  }
  useEffect(() => {
    void load();
  }, []);
  const reset = (name = reader) => {
    setInput("");
    void load(name, "");
  };
  return (
    <>
      <header>
        <b>
          <i />
          Birthright AI
        </b>
        <label>
          View as{" "}
          <select value={reader} onChange={(e) => reset(e.target.value)}>
            <option>Cam</option>
            <option>Jo</option>
          </select>
        </label>
      </header>
      <section>
        <small>Installation preview · Fictional community</small>
        <h1>
          What have we <em>learnt?</em>
        </h1>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void load(reader, input.trim());
          }}
        >
          <input
            aria-label="Search shared knowledge"
            placeholder="Ask about our shared experience"
            value={input}
            maxLength={240}
            onChange={(e) => setInput(e.target.value)}
          />
          <button>
            Search <span aria-hidden="true">→</span>
          </button>
        </form>
        <div className="modes">
          {["meaning", "words"].map((value) => (
            <button
              key={value}
              aria-pressed={mode === value}
              disabled={value === "meaning" && result?.model === false}
              onClick={() => load(reader, question, value)}
            >
              {value === "meaning" ? "AI · Meaning" : "Words"}
            </button>
          ))}
        </div>
        {result?.model === false && (
          <p>
            Word search is available. To enable meaning search, run the model
            setup and restart.
          </p>
        )}
        <details>
          <summary>Try a question</summary>
          {samples.map((q) => (
            <button
              className="link"
              key={q}
              onClick={() => {
                setInput(q);
                void load(reader, q);
              }}
            >
              {q}
            </button>
          ))}
        </details>
      </section>
      <div className="bar">
        <h2>{question ? "Possible sources" : "Community library"}</h2>
        {question && (
          <button className="link" onClick={() => reset()}>
            Show all
          </button>
        )}
      </div>
      <p className="note">
        Switch between Cam and Jo to try sharing. These are sample views. Use
        fictional questions only.
      </p>
      <div aria-live="polite">
        {pending && <p>Checking {reader}’s library…</p>}
        {error && (
          <p>
            Can’t reach the library. Check the server and{" "}
            <button className="link" onClick={() => load()}>
              try again
            </button>
            .
          </p>
        )}
        {result && !result.rows.length && (
          <p>
            No close matches. Try different words or{" "}
            <button className="link" onClick={() => reset()}>
              browse the library
            </button>
            .
          </p>
        )}
        {result?.rows.map((row) => (
          <article key={row.id}>
            <small>
              {row.author} · {row.date} ·{" "}
              {row.id === 10 || (row.id === 0 && !result.shared)
                ? "Private"
                : "Shared"}
            </small>
            <h3>{row.title}</h3>
            <p>{row.text}</p>
            {row.id === 0 && reader === "Jo" && (
              <button
                className="link"
                onClick={() => load(reader, question, mode, !result.shared)}
              >
                {result.shared ? "Stop sharing with Cam" : "Share with Cam"}
              </button>
            )}
          </article>
        ))}
      </div>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
