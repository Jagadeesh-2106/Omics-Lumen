import type { LucideIcon } from 'lucide-react'

export type InfoCardContent = {
  icon: LucideIcon
  title: string
  description: string
  tone: 'teal' | 'cyan' | 'navy'
}

export function InfoCard({ icon: Icon, title, description, tone }: InfoCardContent) {
  return (
    <article className="info-card card">
      <span aria-hidden="true" className={`info-card-icon tone-${tone}`}>
        <Icon size={20} strokeWidth={1.7} />
      </span>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  )
}