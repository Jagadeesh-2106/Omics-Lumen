import { BookOpen, Search, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { PageHeader } from '../components/PageHeader'
import { TutorialCard } from '../components/TutorialCard'
import { TutorialReader } from '../components/TutorialReader'
import { tutorials, type Tutorial } from '../data/tutorials'
import '../styles/tutorials.css'

export function Tutorials() {
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('All topics')
  const [activeTutorial, setActiveTutorial] = useState<Tutorial | null>(null)
  const categories = ['All topics', ...new Set(tutorials.map((tutorial) => tutorial.category))]

  const filteredTutorials = useMemo(() => {
    const searchTerm = query.trim().toLowerCase()
    return tutorials.filter((tutorial) => {
      const matchesCategory = activeCategory === 'All topics' || tutorial.category === activeCategory
      const searchableContent = `${tutorial.title} ${tutorial.description} ${tutorial.category} ${tutorial.keywords.join(' ')}`.toLowerCase()
      return matchesCategory && (!searchTerm || searchableContent.includes(searchTerm))
    })
  }, [activeCategory, query])

  return (
    <div className="tutorials-page">
      <PageHeader
        description="Short, beginner-friendly previews to help you get oriented across multi-omics research topics."
        eyebrow="Learning center"
        title="Tutorials"
      />
      <div className="tutorials-note">
        <BookOpen aria-hidden="true" size={17} />
        <p>These are learning previews, not validated protocols or completed research materials.</p>
      </div>
      <section aria-label="Find tutorials" className="tutorial-controls">
        <div className="tutorial-search-wrap">
          <Search aria-hidden="true" size={17} />
          <label className="visually-hidden" htmlFor="tutorial-search">Search tutorials</label>
          <input
            id="tutorial-search"
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search topics or keywords"
            type="search"
            value={query}
          />
          {query && (
            <button aria-label="Clear search" className="clear-search-button" onClick={() => setQuery('')} type="button">
              <X aria-hidden="true" size={16} />
            </button>
          )}
        </div>
        <p aria-live="polite" className="tutorial-result-count">
          {filteredTutorials.length} {filteredTutorials.length === 1 ? 'topic' : 'topics'}
        </p>
      </section>
      <div aria-label="Filter tutorials by category" className="tutorial-category-filters">
        {categories.map((category) => (
          <button
            aria-pressed={activeCategory === category}
            className={`tutorial-filter${activeCategory === category ? ' is-active' : ''}`}
            key={category}
            onClick={() => setActiveCategory(category)}
            type="button"
          >
            {category}
          </button>
        ))}
      </div>
      {filteredTutorials.length > 0 ? (
        <div aria-label="Tutorial topics" className="tutorial-grid">
          {filteredTutorials.map((tutorial) => (
            <TutorialCard key={tutorial.id} onRead={() => setActiveTutorial(tutorial)} tutorial={tutorial} />
          ))}
        </div>
      ) : (
        <section aria-live="polite" className="tutorial-empty-state">
          <Search aria-hidden="true" size={21} />
          <h2>No matching topics</h2>
          <p>Try a different search or choose another category.</p>
          <button className="btn btn-secondary" onClick={() => { setQuery(''); setActiveCategory('All topics') }} type="button">
            Clear filters
          </button>
        </section>
      )}
      {activeTutorial && <TutorialReader onClose={() => setActiveTutorial(null)} tutorial={activeTutorial} />}
    </div>
  )
}