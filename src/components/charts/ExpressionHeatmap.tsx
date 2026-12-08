const matrix = [
  [0, 1, 2, 3, 4, 3, 2, 1, 0, 2, 3, 4],
  [1, 2, 3, 4, 3, 2, 1, 0, 2, 3, 4, 3],
  [3, 4, 3, 2, 1, 0, 1, 2, 3, 4, 2, 1],
  [4, 3, 2, 1, 0, 1, 2, 3, 4, 2, 1, 0],
  [0, 1, 1, 2, 3, 4, 3, 2, 1, 0, 2, 3],
  [2, 3, 4, 3, 2, 1, 0, 1, 2, 3, 4, 2],
  [3, 2, 1, 0, 1, 2, 3, 4, 3, 2, 1, 0],
  [1, 0, 2, 3, 4, 2, 1, 3, 4, 3, 2, 1],
]

const palettes = {
  teal: ['#eff8f7', '#ccece7', '#8bd5ca', '#42b8a9', '#116e70'],
  blue: ['#f0f7fc', '#cce8f6', '#8bc9e9', '#42a2d0', '#145b83'],
}

type ExpressionHeatmapProps = {
  featureType: string
  palette: keyof typeof palettes
  showAxisLabels: boolean
}

export function ExpressionHeatmap({ featureType, palette, showAxisLabels }: ExpressionHeatmapProps) {
  const colors = palettes[palette]
  const cellWidth = 28
  const cellHeight = 24

  return (
    <div className="demo-chart-wrap heatmap-wrap">
      <svg aria-label={`Illustrative ${featureType.toLowerCase()} expression heatmap using demo data only`} className="demo-chart-svg heatmap-svg" role="img" viewBox="0 0 500 255">
        {matrix.map((row, rowIndex) => row.map((value, columnIndex) => (
          <rect
            fill={colors[value]}
            height={cellHeight - 3}
            key={`${rowIndex}-${columnIndex}`}
            rx="2"
            width={cellWidth - 3}
            x={80 + columnIndex * cellWidth}
            y={22 + rowIndex * cellHeight}
          />
        )))}
        {showAxisLabels && (
          <g className="heatmap-axis-labels">
            {matrix.map((_, index) => <text key={`feature-${index}`} textAnchor="end" x="70" y={38 + index * cellHeight}>{`${featureType} ${String(index + 1).padStart(2, '0')}`}</text>)}
            {matrix[0].map((_, index) => <text key={`sample-${index}`} textAnchor="end" transform={`translate(${98 + index * cellWidth} 226) rotate(-45)`}>{`S${String(index + 1).padStart(2, '0')}`}</text>)}
          </g>
        )}
      </svg>
      <div aria-label="Illustrative display scale" className="heatmap-scale">
        <span>Lower demo value</span>
        <div>{colors.map((color) => <i key={color} style={{ backgroundColor: color }} />)}</div>
        <span>Higher demo value</span>
      </div>
    </div>
  )
}