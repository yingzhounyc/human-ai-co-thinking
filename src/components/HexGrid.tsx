import { HexCell } from "./HexCell"

const items = [
  "Think",
  "Explore",
  "Reflect",
  "Decide",
  "Create",
  "Act"
]

export function HexGrid() {
  return (
    <div className="hex-grid">
      {items.map((item) => (
        <HexCell key={item} label={item} />
      ))}
    </div>
  )
}
