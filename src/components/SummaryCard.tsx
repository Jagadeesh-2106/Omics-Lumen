import type { LucideIcon } from 'lucide-react'

type SummaryCardProps = {
  icon: LucideIcon
  label: string
  value: string
  detail: string
  tone?: 'teal' | 'cyan' | 'navy' | 'neutral'
}

export function SummaryCard({ icon: Icon, label, value, detail, tone = 'teal' }: SummaryCardProps) {
  return (
    <article className="summary-card card">
      <div className="summary-card-heading">
        <span className={`summary-icon summary-icon-${tone}`}><Icon aria-hidden="true" size={17} /></span>
        <span className="summary-label">{label}</span>
      </div>
      <p className="summary-value">{value}</p>
      <p className="summary-detail">{detail}</p>
    </article>
  )
}