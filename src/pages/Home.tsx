import {
  Activity,
  ArrowDown,
  ArrowRight,
  Atom,
  BarChart3,
  Database,
  Dna,
  HeartPulse,
  Layers,
  Network,
  Search,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Workflow,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { InfoCard, type InfoCardContent } from '../components/InfoCard'
import { SectionHeading } from '../components/SectionHeading'
import '../styles/home.css'

const modalities: InfoCardContent[] = [
  {
    icon: Dna,
    title: 'Genomics',
    description: 'Explore sequence-level information, variation, and the molecular context encoded in DNA.',
    tone: 'teal',
  },
  {
    icon: Atom,
    title: 'Proteomics',
    description: 'Bring protein abundance and function into a broader view of biological systems.',
    tone: 'cyan',
  },
  {
    icon: Activity,
    title: 'Metabolomics',
    description: 'Consider small-molecule profiles as another layer of cellular state and activity.',
    tone: 'navy',
  },
]

const capabilities: InfoCardContent[] = [
  {
    icon: Database,
    title: 'Data Upload',
    description: 'A clear starting point for bringing study datasets into a shared workspace.',
    tone: 'teal',
  },
  {
    icon: ShieldCheck,
    title: 'Data Quality Control',
    description: 'A dedicated stage for reviewing data quality and documenting preparation.',
    tone: 'cyan',
  },
  {
    icon: BarChart3,
    title: 'Statistical Analysis',
    description: 'A structured home for analytical methods, comparisons, and study settings.',
    tone: 'navy',
  },
  {
    icon: Search,
    title: 'Data Visualization',
    description: 'Make patterns and relationships easier to inspect across research datasets.',
    tone: 'teal',
  },
  {
    icon: Layers,
    title: 'Histopathology Integration',
    description: 'Connect tissue-level context with molecular measurements in a study.',
    tone: 'cyan',
  },
  {
    icon: Network,
    title: 'Multimodal Analysis',
    description: 'Bring multiple assay types together for a more connected research view.',
    tone: 'navy',
  },
  {
    icon: Sparkles,
    title: 'Future Quantum Machine Learning Research',
    description: 'An exploratory research direction for evaluating quantum machine-learning methods.',
    tone: 'teal',
  },
]

const applications: InfoCardContent[] = [
  {
    icon: HeartPulse,
    title: 'Cancer research',
    description: 'Study molecular patterns and biological context across cancer research datasets.',
    tone: 'teal',
  },
  {
    icon: Stethoscope,
    title: 'Precision medicine',
    description: 'Support research into how molecular profiles relate to individual disease biology.',
    tone: 'cyan',
  },
  {
    icon: Search,
    title: 'Biomarker discovery',
    description: 'Explore candidate signals across multiple layers of biological data.',
    tone: 'navy',
  },
  {
    icon: Workflow,
    title: 'Disease classification',
    description: 'Investigate how integrated molecular features may inform research groupings.',
    tone: 'teal',
  },
]

const workflow = [
  'Data Collection',
  'Preprocessing',
  'Analysis',
  'Visualization',
  'Interpretation',
]

export function Home() {
  return (
    <div className="landing-page">
      <section aria-labelledby="hero-title" className="landing-hero">
        <div className="landing-hero-inner">
          <div className="landing-hero-copy">
            <p className="hero-kicker"><Dna aria-hidden="true" size={16} /> OMICS LUMEN</p>
            <h1 id="hero-title">Illuminating biological complexity through multi-omics intelligence.</h1>
            <p className="hero-description">
              A research platform bringing genomics, proteomics, and metabolomics into one considered workspace.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary hero-button" to="/upload">
                Get started <ArrowRight aria-hidden="true" size={17} />
              </Link>
              <a className="btn hero-button hero-button-secondary" href="#platform">
                Explore platform <ArrowDown aria-hidden="true" size={16} />
              </a>
            </div>
            <p className="hero-tagline">Illuminating Biological Complexity Through Multi-Omics Intelligence.</p>
          </div>
        </div>
        <p className="hero-credit">
          Image: <a href="https://commons.wikimedia.org/wiki/File:DNA_Repair.jpg" rel="noreferrer" target="_blank">Tom Ellenberger / Wikimedia Commons</a> · Public domain
        </p>
      </section>

      <section aria-labelledby="platform-title" className="landing-section intro-section" id="platform">
        <div className="intro-mark" aria-hidden="true"><Dna size={30} strokeWidth={1.5} /></div>
        <div className="intro-copy">
          <SectionHeading
            description="OMICS LUMEN is being developed to help researchers organize, examine, and connect complex biological datasets. By bringing distinct molecular layers into a shared research environment, the platform supports a more integrated view of biological systems."
            eyebrow="A clearer view of biology"
            id="platform-title"
            title="Research across layers, not in silos."
          />
        </div>
      </section>

      <section aria-labelledby="modalities-title" className="landing-section section-wash">
        <div className="section-inner">
          <SectionHeading
            description="Different molecular layers offer complementary perspectives on the systems under study."
            eyebrow="Connected disciplines"
            id="modalities-title"
            title="Three lenses. One biological picture."
          />
          <div className="info-grid info-grid-three">
            {modalities.map((modality) => <InfoCard key={modality.title} {...modality} />)}
          </div>
        </div>
      </section>

      <section aria-labelledby="capabilities-title" className="landing-section">
        <div className="section-inner">
          <SectionHeading
            description="A modular foundation for the stages and methods that shape multi-omics research."
            eyebrow="Platform capabilities"
            id="capabilities-title"
            title="From incoming data to integrated insight."
          />
          <div className="info-grid info-grid-capabilities">
            {capabilities.map((capability) => <InfoCard key={capability.title} {...capability} />)}
          </div>
        </div>
      </section>

      <section aria-labelledby="workflow-title" className="workflow-section">
        <div className="section-inner">
          <SectionHeading
            description="A connected path from gathering study material to making sense of the results."
            eyebrow="Research workflow"
            id="workflow-title"
            title="A thoughtful path through the work."
            inverse
          />
          <ol className="workflow-list">
            {workflow.map((step, index) => (
              <li className="workflow-step" key={step}>
                <span className="workflow-number">0{index + 1}</span>
                <span className="workflow-label">{step}</span>
                {index < workflow.length - 1 && <ArrowRight aria-hidden="true" className="workflow-arrow" size={18} />}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="applications-title" className="landing-section section-wash">
        <div className="section-inner">
          <SectionHeading
            description="An adaptable research environment for questions spanning molecular biology and translational science."
            eyebrow="Biomedical research"
            id="applications-title"
            title="Built around important research questions."
          />
          <div className="info-grid info-grid-four">
            {applications.map((application) => <InfoCard key={application.title} {...application} />)}
          </div>
        </div>
      </section>

      <section aria-labelledby="cta-title" className="landing-cta">
        <div className="landing-cta-copy">
          <p className="cta-eyebrow">Begin with your research question</p>
          <h2 id="cta-title">Bring your data into focus.</h2>
          <p>Start at the data upload workspace and prepare your project for the next step.</p>
        </div>
        <Link className="btn btn-primary hero-button" to="/upload">
          Go to Data Upload <ArrowRight aria-hidden="true" size={17} />
        </Link>
      </section>
    </div>
  )
}