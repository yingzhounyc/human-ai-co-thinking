import { HexGrid } from "./components/HexGrid"

export default function App() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center" }}>
      <h1 style={{ position: "absolute", top: 24, left: 24 }}>
        HexaMind UI
      </h1>
      <HexGrid />
    </div>
  )
}