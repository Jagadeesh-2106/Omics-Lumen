import {
  ArrowRight,
  BookOpen,
  Code2,
  Database,
  Eye,
  FlaskConical,
  Layers3,
  Network,
  ShieldCheck,
  Target,
} from 'lucide-react'
import { useState } from 'react'
import { PageHeader } from '../components/PageHeader'
import '../styles/about.css'

const objectives = [
  { icon: Layers3, title: 'Connect molecular layers', detail: 'Create a shared workspace for genomics, proteomics, and metabolomics data.' },
  { icon: ShieldCheck, title: 'Make workflows transparent', detail: 'Keep data context, method choices, and future processing stages visible.' },
  { icon: BookOpen, title: 'Support informed exploration', detail: 'Provide clear learning materials and understandable research interfaces.' },
  { icon: Eye, title: 'Keep interpretation careful', detail: 'Distinguish exploratory views from validated methods and conclusions.' },
]

const architecture = [
  { icon: Code2, layer: 'Interface', technology: 'React · TypeScript · Vite', status: 'Current foundation' },
  { icon: Network, layer: 'Navigation', technology: 'React Router · reusable layouts', status: 'Current foundation' },
  { icon: Database, layer: 'Workspace state', technology: 'Client-side UI state', status: 'Current foundation' },
  { icon: FlaskConical, layer: 'Scientific methods', technology: 'Validated analysis integrations', status: 'Planned' },
]

const roadmap = [
  { phase: '01', title: 'Interface foundation', status: 'Current', description: 'Reusable navigation, learning pages, upload UI, and dashboard previews.' },
  { phase: '02', title: 'Data workflows', status: 'Planned', description: 'Define project persistence, file handling, and modality-aware validation.' },
  { phase: '03', title: 'Scientific integrations', status: 'Planned', description: 'Evaluate and integrate documented methods with appropriate validation.' },
  { phase: '04', title: 'Reproducible research', status: 'Planned', description: 'Develop provenance, reviewable outputs, and workflow documentation.' },
]

export function About() {
  const [contactName, setContactName] = useState('')
  const [contactEmail, setContactEmail] = useState('')
  const [organization, setOrganization] = useState('')

  return (
    <div className="about-page">
      <PageHeader
        description="A research platform in development, designed to bring multiple molecular data layers into a clear, connected workspace."
        eyebrow="About the platform"
        title="Illuminating biological complexity."
      />
      <section aria-labelledby="about-intro-title" className="about-intro-panel">
        <div className="about-intro-mark"><Layers3 aria-hidden="true" size={22} /></div>
        <div>
          <p className="section-kicker">Platform introduction</p>
          <h2 id="about-intro-title">A connected environment for multi-omics research.</h2>
          <p>OMICS LUMEN is a modular bioinformatics platform in development. It is intended to help researchers organize data across molecular modalities, explore appropriate workflows, and keep the context around scientific interpretation visible.</p>
        </div>
      </section>
      <section aria-label="Vision and mission" className="about-vision-mission">
        <article className="about-statement-card">
          <span className="about-card-icon"><Eye aria-hidden="true" size={19} /></span>
          <p className="section-kicker">Vision</p>
          <h2>Make complex biological data easier to see together.</h2>
          <p>Support a research environment where multiple molecular perspectives can be explored with clarity and care.</p>
        </article>
        <article className="about-statement-card about-mission-card">
          <span className="about-card-icon"><Target aria-hidden="true" size={19} /></span>
          <p className="section-kicker">Mission</p>
          <h2>Build transparent tools for connected research workflows.</h2>
          <p>Develop understandable interfaces that bring data, methods, and learning resources into one modular platform.</p>
        </article>
      </section>
      <section aria-labelledby="objectives-title" className="about-section">
        <div className="about-section-heading">
          <p className="section-kicker">Research objectives</p>
          <h2 id="objectives-title">Principles guiding development.</h2>
        </div>
        <div className="about-objectives-grid">
          {objectives.map(({ icon: Icon, title, detail }) => (
            <article className="about-objective" key={title}>
              <Icon aria-hidden="true" size={19} />
              <h3>{title}</h3>
              <p>{detail}</p>
            </article>
          ))}
        </div>
      </section>
      <section aria-labelledby="architecture-title" className="about-section about-architecture-section">
        <div className="about-section-heading">
          <p className="section-kicker">Technology architecture</p>
          <h2 id="architecture-title">A modular foundation.</h2>
          <p>Current interface technologies are separated from planned scientific integrations.</p>
        </div>
        <div className="architecture-list">
          {architecture.map(({ icon: Icon, layer, technology, status }, index) => (
            <article className="architecture-row" key={layer}>
              <span className="architecture-number">0{index + 1}</span>
              <span className="architecture-icon"><Icon aria-hidden="true" size={17} /></span>
              <span className="architecture-layer">{layer}</span>
              <span className="architecture-technology">{technology}</span>
              <span className={`architecture-status${status === 'Planned' ? ' is-planned' : ''}`}>{status}</span>
            </article>
          ))}
        </div>
      </section>
      <section aria-labelledby="roadmap-title" className="about-section">
        <div className="about-section-heading">
          <p className="section-kicker">Development roadmap</p>
          <h2 id="roadmap-title">An iterative path from interface to research workflows.</h2>
          <p>Indicative phases only; no release dates or completed scientific capabilities are implied.</p>
        </div>
        <ol className="about-roadmap">
          {roadmap.map((item) => (
            <li className="roadmap-item" key={item.phase}>
              <span className="roadmap-phase">{item.phase}</span>
              <div className="roadmap-copy">
                <div className="roadmap-title-row">
                  <h3>{item.title}</h3>
                  <span className={`roadmap-status${item.status === 'Current' ? ' is-current' : ''}`}>{item.status}</span>
                </div>
                <p>{item.description}</p>
              </div>
              {item.phase !== '04' && <ArrowRight aria-hidden="true" className="roadmap-arrow" size={17} />}
            </li>
          ))}
        </ol>
      </section>
      <section aria-labelledby="contact-title" className="about-contact-section">
        <div className="about-contact-copy">
          <p className="section-kicker">Contact</p>
          <h2 id="contact-title">Add your platform contact details.</h2>
          <p>These editable fields are placeholders for project-specific contact information. They remain in this page only and are not submitted or saved.</p>
        </div>
        <div className="about-contact-fields">
          <label>Contact name
            <input onChange={(event) => setContactName(event.target.value)} placeholder="Add a contact name" value={contactName} />
          </label>
          <label>Email address
            <input onChange={(event) => setContactEmail(event.target.value)} placeholder="Add a contact email" type="email" value={contactEmail} />
          </label>
          <label>Organization
            <input onChange={(event) => setOrganization(event.target.value)} placeholder="Add an institution or group" value={organization} />
          </label>
        </div>
      </section>
    </div>
  )
}