import { ArrowUpRight, BookOpen } from 'lucide-react'
import type { Tutorial } from '../data/tutorials'

type TutorialCardProps = { tutorial: Tutorial; onRead: () => void }

export function TutorialCard({ tutorial, onRead }: TutorialCardProps) {
  return (
    <article className="tutorial-card card">
      <div className="tutorial-card-topline">
        <span className="tutorial-category-label">{tutorial.category}</span>
        <span className="tutorial-read-time">{tutorial.readTime}</span>
      </div>
      <h2>{tutorial.title}</h2>
      <p className="tutorial-card-description">{tutorial.description}</p>
      <button className="tutorial-read-button" onClick={onRead} type="button">
        <BookOpen aria-hidden="true" size={16} /> Read tutorial
        <ArrowUpRight aria-hidden="true" className="tutorial-read-arrow" size={15} />
      </button>
    </article>
  )
}