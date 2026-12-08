const points = [
  { x: 104, y: 82, group: 'a' }, { x: 123, y: 104, group: 'a' }, { x: 145, y: 76, group: 'a' },
  { x: 160, y: 121, group: 'a' }, { x: 184, y: 92, group: 'a' }, { x: 202, y: 132, group: 'a' },
  { x: 222, y: 105, group: 'a' }, { x: 239, y: 146, group: 'a' }, { x: 260, y: 118, group: 'a' },
  { x: 300, y: 190, group: 'b' }, { x: 326, y: 214, group: 'b' }, { x: 345, y: 180, group: 'b' },
  { x: 364, y: 229, group: 'b' }, { x: 386, y: 199, group: 'b' }, { x: 407, y: 240, group: 'b' },
  { x: 429, y: 211, group: 'b' }, { x: 449, y: 250, group: 'b' }, { x: 472, y: 222, group: 'b' },
]

type PcaDemoChartProps = { showAxisLabels: boolean }

export function PcaDemoChart({ showAxisLabels }: PcaDemoChartProps) {
  return (
    <div className="demo-chart-wrap">
      <svg aria-label="Illustrative demo PCA-style scatter plot, not calculated from a dataset" className="demo-chart-svg" role="img" viewBox="0 0 560 310">
        <g className="chart-grid-lines">
          {[65, 110, 155, 200, 245].map((y) => <line key={`h${y}`} x1="58" x2="526" y1={y} y2={y} />)}
          {[105, 190, 275, 360, 445, 520].map((x) => <line key={`v${x}`} x1={x} x2={x} y1="34" y2="264" />)}
        </g>
        <g className="chart-axis-lines"><line x1="58" x2="526" y1="264" y2="264" /><line x1="58" x2="58" y1="34" y2="264" /></g>
        {points.map((point, index) => (
          <circle className={`pca-point pca-point-${point.group}`} cx={point.x} cy={point.y} key={`${point.group}-${index}`} r="6" />
        ))}
        {showAxisLabels && <g className="chart-axis-labels"><text x="292" y="299" textAnchor="middle">Component 1 · demo</text><text transform="translate(18 150) rotate(-90)" textAnchor="middle">Component 2 · demo</text></g>}
      </svg>
      <div aria-label="Demo sample groups" className="chart-legend">
        <span><i className="legend-dot legend-dot-a" />Demo group A</span>
        <span><i className="legend-dot legend-dot-b" />Demo group B</span>
      </div>
    </div>
  )
}