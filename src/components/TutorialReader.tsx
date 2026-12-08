import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import type { Tutorial } from '../data/tutorials'

type TutorialReaderProps = { tutorial: Tutorial; onClose: () => void }

export function TutorialReader({ tutorial, onClose }: TutorialReaderProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = `tutorial-reader-${tutorial.id}`

  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
    return () => {
      if (dialog?.open) dialog.close()
    }
  }, [])

  return (
    <dialog
      aria-labelledby={titleId}
      className="tutorial-reader"
      onCancel={(event) => { event.preventDefault(); onClose() }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose() }}
      ref={dialogRef}
    >
      <header className="tutorial-reader-header">
        <div>
          <span className="tutorial-category-label">{tutorial.category}</span>
          <p className="tutorial-reader-kicker">Beginner guide preview · {tutorial.readTime}</p>
        </div>
        <button aria-label="Close tutorial preview" autoFocus className="tutorial-reader-close" onClick={onClose} type="button">
          <X aria-hidden="true" size={19} />
        </button>
      </header>
      <div className="tutorial-reader-content">
        <h2 id={titleId}>{tutorial.title}</h2>
        <p className="tutorial-reader-intro">{tutorial.introduction}</p>
        <h3>At a glance</h3>
        <ul>{tutorial.keyPoints.map((point) => <li key={point}>{point}</li>)}</ul>
        <p className="tutorial-reader-disclaimer">Learning preview only. This is introductory educational content, not a validated protocol or completed research material.</p>
      </div>
    </dialog>
  )
}