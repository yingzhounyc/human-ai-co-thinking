import CoThinking from "./cothing/CoThinking"

export default function App() {
  return (
    <div style={{ minHeight: "100vh" }}>
      <h1 style={{ position: "absolute", top: 24, left: 24, margin: 0 }}>
        HexaMind UI
      </h1>
      <CoThinking />
    </div>
  )
}