type HexCellProps = {
    label: string
    onClick?: () => void
  }
  
  export function HexCell({ label, onClick }: HexCellProps) {
    return (
      <div className="hex" onClick={onClick}>
        <span>{label}</span>
      </div>
    )
  }
  