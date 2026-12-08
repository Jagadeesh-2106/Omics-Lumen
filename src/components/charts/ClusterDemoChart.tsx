const samples = [
  { label: 'S01', y: 49, group: 'a' }, { label: 'S02', y: 83, group: 'a' },
  { label: 'S03', y: 117, group: 'a' }, { label: 'S04', y: 168, group: 'b' },
  { label: 'S05', y: 202, group: 'b' }, { label: 'S06', y: 236, group: 'b' },
]

export function ClusterDemoChart() {
  return (
    <div className="demo-chart-wrap cluster-chart-wrap">
      <svg aria-label="Illustrative demo clustering tree, not calculated from a dataset" className="demo-chart-svg cluster-svg" role="img" viewBox="0 0 520 285">
        <g className="cluster-branches">
          <path d="M90 49 H155 V83 H215 M90 117 H155 V83 M155 83 H260 V168 M90 202 H155 V236 M90 168 H155 V202 M155 202 H260 V168 M260 168 H345 V117 M345 117 H405 V83" />
          {samples.map((sample) => <line key={sample.label} x1="90" x2="40" y1={sample.y} y2={sample.y} />)}
        </g>
        {samples.map((sample) => (
          <g key={sample.label}>
            <circle className={`cluster-point cluster-point-${sample.group}`} cx="90" cy={sample.y} r="6" />
            <text className="cluster-sample-label" x="20" y={sample.y + 4}>{sample.label}</text>
          </g>
        ))}
        <text className="cluster-scale-label" textAnchor="middle" x="300" y="272">Illustrative branch layout · demo</text>
      </svg>
      <div aria-label="Demo cluster groups" className="chart-legend">
        <span><i className="legend-dot legend-dot-a" />Demo group A</span>
        <span><i className="legend-dot legend-dot-b" />Demo group B</span>
      </div>
    </div>
  )
}