import { useState } from "react";

/* ----------------------------
   Thinking Modes with Descriptions
---------------------------- */

const MODES = [
  { 
    id: "question", 
    label: "Question",
    description: "Ask clarifying questions to understand the problem better. Explore what you know and don't know."
  },
  { 
    id: "clarify", 
    label: "Clarify",
    description: "Define terms, establish context, and ensure shared understanding of the topic at hand."
  },
  { 
    id: "challenge", 
    label: "Challenge",
    description: "Question assumptions, test ideas critically, and explore alternative perspectives."
  },
  { 
    id: "synthesize", 
    label: "Synthesize",
    description: "Combine different ideas and perspectives to create new insights and connections."
  },
  { 
    id: "imagine", 
    label: "Imagine",
    description: "Explore possibilities, envision future scenarios, and think creatively beyond current constraints."
  },
  { 
    id: "decide", 
    label: "Decide",
    description: "Evaluate options, make choices, and commit to a direction based on your thinking process."
  }
];

/* ----------------------------
   Adjacency Rules
---------------------------- */

const ADJACENCY = {
  question: ["clarify", "challenge"],
  clarify: ["question", "challenge", "synthesize"],
  challenge: ["clarify", "synthesize", "imagine"],
  synthesize: ["challenge", "decide", "imagine"],
  imagine: ["synthesize", "decide"],
  decide: ["question"]
};

/* ----------------------------
   Helpers
---------------------------- */

function getHexState(modeId, activeMode) {
  if (modeId === activeMode) return "active";
  if (ADJACENCY[activeMode]?.includes(modeId)) return "suggested";
  return "idle";
}

function hexPoints(centerX, centerY, size) {
  const points = [];
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 3) * i;
    const x = centerX + size * Math.cos(angle);
    const y = centerY + size * Math.sin(angle);
    points.push(`${x.toFixed(2)},${y.toFixed(2)}`);
  }
  return points.join(" ");
}

/* ----------------------------
   Component
---------------------------- */

export default function HexThinkingGrid({ activeMode, onModeSelect }) {

 // const [activeMode, setActiveMode] = useState(null);
  const [hoveredMode, setHoveredMode] = useState(null);
  const size = 45;

  // Hardcoded layout (simple honeycomb)
  const positions = [
    { x: 160, y: 70 },   // question
    { x: 260, y: 70 },   // clarify
    { x: 110, y: 160 },  // challenge
    { x: 210, y: 160 },  // synthesize
    { x: 310, y: 160 },  // imagine
    { x: 210, y: 260 }   // decide
  ];

  return (
    <div style={{ position: 'relative', display: 'inline-block', paddingBottom: '100px' }}>
      <svg
          width="420"
          height="340"
          viewBox="0 0 420 340"
          style={{ border: "1px solid #eee", overflow: "visible", display: 'block' }}
      >
        <style>{`
          .hex {
            will-change: auto;
          }

          .hex polygon {
            fill: #f5f5f5;
            stroke: #cccccc;
            stroke-width: 1.5;
            stroke-linejoin: miter;
            stroke-linecap: butt;
            cursor: pointer;
            vector-effect: non-scaling-stroke;
          }

          .hex text {
            text-anchor: middle;
            dominant-baseline: middle;
            font-size: 12px;
            fill: #222;
            pointer-events: none;
            user-select: none;
          }

          .hex.active polygon {
            fill: #e71939;
            stroke: #e71939;
            stroke-width: 0;
          }

          .hex.active text {
            fill: #ffffff;
          }

          .hex.suggested polygon {
            fill: #ffffff;
            stroke: #6aade4;
            stroke-width: 3;
            stroke-linejoin: miter;
            stroke-linecap: butt;
          }

          .hex.idle polygon {
            opacity: 0.85;
          }
        `}</style>

        {MODES.map((mode, index) => {
          const state = getHexState(mode.id, activeMode);
          const { x, y } = positions[index];

          return (
            <g
              key={mode.id}
              className={`hex ${mode.id} ${state}`}
              onMouseEnter={() => setHoveredMode(mode)}
              onMouseLeave={() => setHoveredMode(null)}
              style={{ cursor: 'pointer' }}
            >
              <polygon 
                points={hexPoints(x, y, size)} 
                onClick={() => onModeSelect(mode.id)}
              />
              <text x={x} y={y}>{mode.label}</text>
            </g>
          );
        })}
      </svg>

      {/* Tooltip - positioned outside SVG to prevent interference */}
      {hoveredMode && (
        <div 
          style={{
            position: 'absolute',
            bottom: '0',
            left: '50%',
            transform: 'translateX(-50%)',
            backgroundColor: '#2c3e50',
            color: '#ffffff',
            padding: '12px 16px',
            borderRadius: '8px',
            fontSize: '14px',
            maxWidth: '320px',
            width: 'max-content',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            zIndex: 1000,
            textAlign: 'center',
            lineHeight: '1.5',
            pointerEvents: 'none'
          }}
        >
          <div style={{ fontWeight: 'bold', marginBottom: '4px', fontSize: '15px' }}>
            {hoveredMode.label}
          </div>
          <div style={{ fontSize: '13px', opacity: 0.95 }}>
            {hoveredMode.description}
          </div>
          {/* Tooltip arrow */}
          <div style={{
            position: 'absolute',
            top: '-6px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '0',
            height: '0',
            borderLeft: '6px solid transparent',
            borderRight: '6px solid transparent',
            borderBottom: '6px solid #2c3e50'
          }} />
        </div>
      )}
    </div>
  );
}
