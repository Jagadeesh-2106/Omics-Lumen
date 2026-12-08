import { Database } from 'lucide-react'

type DatasetEmptyStateProps = {
  title: string
  description: string
}

export function DatasetEmptyState({ title, description }: DatasetEmptyStateProps) {
  return (
    <section aria-label="No dataset selected" className="dataset-empty-state card">
      <span className="empty-state-icon"><Database aria-hidden="true" size={22} /></span>
      <div>
        <p className="section-kicker">Dataset required</p>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
    </section>
  )
}