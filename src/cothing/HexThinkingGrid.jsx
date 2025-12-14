import { useState } from "react";

const MODES = [
  { id: "question", label: "Question" },
  { id: "clarify", label: "Clarify" },
  { id: "challenge", label: "Challenge" },
  { id: "synthesize", label: "Synthesize" },
  { id: "imagine", label: "Imagine" },
  { id: "decide", label: "Decide" }
];

// Adjacency rules: defines which modes are adjacent to each active mode
// Adjacent modes will be shown as "suggested" when their neighbor is active
const ADJACENCY = {
  question: ["clarify", "challenge"],
  clarify: ["question", "challenge", "synthesize"],
  challenge: ["clarify", "synthesize", "imagine"],
  synthesize: ["challenge", "decide", "imagine"],
  imagine: ["synthesize", "decide"],
  decide: ["question"]
};

/**
 * Determines the visual state of a hex based on adjacency rules
 * @param {string} modeId - The ID of the mode being evaluated
 * @param {string|null} activeMode - The currently active mode ID (null if none)
 * @returns {"active"|"suggested"|"idle"} The state to apply to this hex
 */
function getHexState(modeId, activeMode) {
  // If this is the active mode, always show as active
  if (modeId === activeMode) {
    return "active";
  }
  
  // If no mode is active, show as idle
  if (!activeMode) {
    return "idle";
  }
  
  // Check if this mode is adjacent to the active mode
  const adjacentModes = ADJACENCY[activeMode];
  if (adjacentModes && adjacentModes.includes(modeId)) {
    return "suggested";
  }
  
  // Otherwise, show as idle
  return "idle";
}

// Hexagon points (flat top)
// Size: radius = 50
function getHexPoints(centerX, centerY, radius = 50) {
  const points = [];
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 3) * i - Math.PI / 6; // Offset for flat-top hex
    const x = centerX + radius * Math.cos(angle);
    const y = centerY + radius * Math.sin(angle);
    points.push(`${x},${y}`);
  }
  return points.join(" ");
}

export default function HexThinkingGrid() {
  const [activeMode, setActiveMode] = useState(null);

  // Honeycomb layout positions (hardcoded)
  // Layout: 2 rows, 3 columns offset
  const positions = [
    { x: 100, y: 87 },   // question (top-left)
    { x: 200, y: 87 },   // clarify (top-center)
    { x: 150, y: 174 },  // challenge (middle-left, offset)
    { x: 250, y: 174 },  // synthesize (middle-center)
    { x: 300, y: 87 },   // imagine (top-right)
    { x: 200, y: 261 },  // decide (bottom-center)
  ];

  const handleHexClick = (modeId) => {
    setActiveMode(modeId);
  };

  return (
    <div className="hex-thinking-grid">
      <style>{`
        .hex-thinking-grid {
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 40px;
        }
        
        .hex-thinking-grid svg {
          width: 450px;
          height: 400px;
        }
        
        .hex-thinking-grid .hex {
          cursor: pointer;
        }
        
        /* Base text styles */
        .hex-thinking-grid .hex text {
          font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          font-size: 14px;
          text-anchor: middle;
          dominant-baseline: middle;
          pointer-events: none;
        }
        
        /* Idle state - default */
        .hex-thinking-grid .hex.idle polygon {
          fill: #e5e7eb !important;
          stroke: #9ca3af !important;
          stroke-width: 1.5 !important;
        }
        
        .hex-thinking-grid .hex.idle text {
          fill: #6b7280 !important;
        }
        
        /* Active state - clicked hex */
        .hex-thinking-grid .hex.active polygon {
          fill: #33658A !important;
          stroke: #1e3a52 !important;
          stroke-width: 3 !important;
        }
        
        .hex-thinking-grid .hex.active text {
          fill: #ffffff !important;
          font-weight: 600 !important;
        }
        
        /* Suggested state - adjacent to active */
        .hex-thinking-grid .hex.suggested polygon {
          fill: #ffffff !important;
          stroke: #33658A !important;
          stroke-width: 2.5 !important;
        }
        
        .hex-thinking-grid .hex.suggested text {
          fill: #33658A !important;
          font-weight: 500 !important;
        }
      `}</style>
      
      <svg viewBox="0 0 450 400">
        {MODES.map((mode, index) => {
          const state = getHexState(mode.id, activeMode);
          const pos = positions[index];
          const points = getHexPoints(pos.x, pos.y, 50);
          
          // Determine styles based on state
          const polygonStyle = 
            state === "active" 
              ? { fill: "#33658A", stroke: "#1e3a52", strokeWidth: 3 }
              : state === "suggested"
              ? { fill: "#ffffff", stroke: "#33658A", strokeWidth: 2.5 }
              : { fill: "#e5e7eb", stroke: "#9ca3af", strokeWidth: 1.5 };
          
          const textStyle =
            state === "active"
              ? { fill: "#ffffff", fontWeight: 600 }
              : state === "suggested"
              ? { fill: "#33658A", fontWeight: 500 }
              : { fill: "#6b7280", fontWeight: 400 };
          
          return (
            <g
              key={mode.id}
              className={`hex ${mode.id} ${state}`}
              onClick={() => handleHexClick(mode.id)}
              style={{ cursor: "pointer" }}
            >
              <polygon points={points} style={polygonStyle} />
              <text 
                x={pos.x} 
                y={pos.y}
                style={{
                  ...textStyle,
                  fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
                  fontSize: "14px",
                  textAnchor: "middle",
                  dominantBaseline: "middle",
                  pointerEvents: "none"
                }}
              >
                {mode.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}