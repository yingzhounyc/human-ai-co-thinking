import { useState } from "react";
import HexThinkingGrid from "./HexThinkingGrid";
import { SYSTEM_PROMPTS } from "./prompts";
import "./coThinking.css";

export default function CoThinking() {
  const [topic, setTopic] = useState("");
  const [activeMode, setActiveMode] = useState(null);
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleModeSelect(modeId) {
    if (!topic.trim()) {
      alert("Please enter a topic first.");
      return;
    }

    setActiveMode(modeId);
    setLoading(true);
    setResponse("");

    try {
      const res = await fetch("/api/think", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic,
          systemPrompt: SYSTEM_PROMPTS[modeId]
        })
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "AI request failed");
      }

      const data = await res.json();
      setResponse(data.output);
    } catch (error) {
      console.error("AI error:", error);
      setResponse(`Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="co-thinking-hybrid">
      {/* TITLE */}
      <h1 className="main-title">Human-AI Co-Thinking Space</h1>

      {/* DESCRIPTION */}
      <div className="description-section">
        <p>
          This workspace helps you think through problems with AI support using six complementary thinking modes. 
          Enter your topic, select a thinking mode from the hexagons, and let AI guide you through different perspectives. 
          Adjacent hexagons suggest natural next steps in your thinking process.
        </p>
      </div>

      {/* MIDDLE ROW: Hexicons + Input */}
      <div className="middle-row">
        <div className="hex-panel">
          <HexThinkingGrid
            activeMode={activeMode}
            onModeSelect={handleModeSelect}
          />
        </div>

        <div className="input-panel">
          <textarea
            className="topic-input"
            placeholder="What are you thinking about?"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          />
        </div>
      </div>

      {/* BOTTOM ROW: AI Output below hexicons */}
      <div className="output-panel">
        {loading ? "Thinking…" : response}
      </div>
    </div>
  );
}
