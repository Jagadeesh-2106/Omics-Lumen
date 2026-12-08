import { useId, type ReactNode } from 'react'
import { DemoDataBadge } from './DemoDataBadge'

type ChartPanelProps = {
  title: string
  description: string
  note: string
  children: ReactNode
  className?: string
}

export function ChartPanel({ title, description, note, children, className = '' }: ChartPanelProps) {
  const headingId = useId()

  return (
    <section aria-labelledby={headingId} className={`chart-panel card ${className}`}>
      <header className="chart-panel-header">
        <div>
          <p className="chart-panel-kicker">Illustrative view</p>
          <h2 id={headingId}>{title}</h2>
          <p className="chart-panel-description">{description}</p>
        </div>
        <DemoDataBadge />
      </header>
      <div className="chart-panel-content">{children}</div>
      <p className="chart-panel-note">{note}</p>
    </section>
  )
}