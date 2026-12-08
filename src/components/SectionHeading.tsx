type SectionHeadingProps = {
  eyebrow: string
  title: string
  description: string
  id: string
  inverse?: boolean
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  id,
  inverse = false,
}: SectionHeadingProps) {
  return (
    <header className={`section-heading${inverse ? ' section-heading-inverse' : ''}`}>
      <p className="section-eyebrow">{eyebrow}</p>
      <h2 id={id}>{title}</h2>
      <p className="section-description">{description}</p>
    </header>
  )
}