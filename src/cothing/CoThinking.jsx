import { useState } from "react";
import { MODES } from "./modes";
import { SYSTEM_PROMPTS } from "./prompts";
import "./coThinking.css";

export default function CoThinking() {
  const [topic, setTopic] = useState("");
  const [activeMode, setActiveMode] = useState(null);
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleModeClick(modeId) {
    if (!topic) {
      alert("Enter a topic first");
      return;
    }

    setActiveMode(modeId);
    setLoading(true);
    setResponse("");

    const res = await fetch("/api/think", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        topic,
        systemPrompt: SYSTEM_PROMPTS[modeId]
      })
    });

    const data = await res.json();
    setResponse(data.output);
    setLoading(false);
  }

  return (
    <div className="co-thinking">
      <h1>Human–AI Co-Thinking Space</h1>

      <textarea
        placeholder="What are you thinking about?"
        value={topic}
        onChange={e => setTopic(e.target.value)}
      />

      <div className="hex-grid">
        {MODES.map(mode => (
          <button
            key={mode.id}
            className={`hex ${activeMode === mode.id ? "active" : ""}`}
            onClick={() => handleModeClick(mode.id)}
          >
            <strong>{mode.label}</strong>
            <span>{mode.description}</span>
          </button>
        ))}
      </div>

      <div className="response">
        {loading ? "Thinking…" : response}
      </div>
    </div>
  );
}
