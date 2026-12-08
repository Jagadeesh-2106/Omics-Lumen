import { Activity, Atom, Dna, Info } from 'lucide-react'
import { useState } from 'react'
import { PageHeader } from '../components/PageHeader'
import { OmicsUploadCard, type UploadFormat } from '../components/OmicsUploadCard'
import '../styles/upload.css'

const modalityUploads: {
  name: string
  description: string
  icon: typeof Dna
  formats: UploadFormat[]
}[] = [
  {
    name: 'Genomics',
    description: 'Sequence reads, alignments, and genomic annotations.',
    icon: Dna,
    formats: [
      { label: 'FASTQ', extensions: ['.fastq', '.fq', '.fastq.gz', '.fq.gz'] },
      { label: 'FASTA', extensions: ['.fasta', '.fa', '.fna'] },
      { label: 'VCF', extensions: ['.vcf', '.bcf'] },
      { label: 'BAM / CRAM', extensions: ['.bam', '.cram'] },
      { label: 'BED', extensions: ['.bed'] },
      { label: 'GFF / GTF', extensions: ['.gff', '.gff3', '.gtf'] },
    ],
  },
  {
    name: 'Proteomics',
    description: 'Mass spectrometry data and tabular protein results.',
    icon: Atom,
    formats: [
      { label: 'mzML', extensions: ['.mzml'] },
      { label: 'mzXML', extensions: ['.mzxml'] },
      { label: 'MGF', extensions: ['.mgf'] },
      { label: 'RAW / WIFF', extensions: ['.raw', '.wiff'] },
      { label: 'mzIdentML / mzTab', extensions: ['.mzid', '.mztab'] },
      { label: 'CSV / TSV', extensions: ['.csv', '.tsv'] },
    ],
  },
  {
    name: 'Metabolomics',
    description: 'Mass spectrometry, spectral libraries, and tabular results.',
    icon: Activity,
    formats: [
      { label: 'mzML', extensions: ['.mzml'] },
      { label: 'mzXML', extensions: ['.mzxml'] },
      { label: 'CDF', extensions: ['.cdf'] },
      { label: 'RAW / WIFF', extensions: ['.raw', '.wiff'] },
      { label: 'MSP / mzTab', extensions: ['.msp', '.mztab'] },
      { label: 'CSV / TSV', extensions: ['.csv', '.tsv'] },
    ],
  },
]

export function Upload() {
  const [projectName, setProjectName] = useState('')
  const [description, setDescription] = useState('')

  return (
    <div className="upload-page">
      <PageHeader
        description="Add research files to the appropriate modality. Files are selected and checked in this browser only; they are not sent to a server."
        eyebrow="Workspace / Data"
        title="Data Upload"
      />

      <section aria-labelledby="project-details-title" className="upload-project card">
        <div className="upload-project-heading">
          <div>
            <p className="section-kicker">Study setup</p>
            <h2 id="project-details-title">Project details</h2>
          </div>
          <span className="optional-label">Metadata only</span>
        </div>
        <div className="upload-metadata-fields">
          <div className="upload-field">
            <label htmlFor="project-name">Project name</label>
            <input
              autoComplete="off"
              id="project-name"
              maxLength={100}
              onChange={(event) => setProjectName(event.target.value)}
              placeholder="e.g. Cohort study 2026"
              type="text"
              value={projectName}
            />
          </div>
          <div className="upload-field">
            <label htmlFor="dataset-description">Dataset description <span className="optional-label">Optional</span></label>
            <textarea
              id="dataset-description"
              maxLength={320}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Briefly describe the study or dataset"
              rows={2}
              value={description}
            />
            <span className="field-counter">{description.length}/320</span>
          </div>
        </div>
      </section>

      <div className="upload-section-heading">
        <div>
          <p className="section-kicker">Select the matching modality</p>
          <h2>Choose files by data type</h2>
        </div>
        <p>Each modality has its own file queue.</p>
      </div>

      <div className="omics-upload-grid">
        {modalityUploads.map((modality) => (
          <OmicsUploadCard key={modality.name} {...modality} />
        ))}
      </div>

      <p className="upload-session-note" role="note">
        <Info aria-hidden="true" size={17} />
        File selection and extension checks happen locally. Nothing is uploaded or scientifically processed in this phase.
      </p>
    </div>
  )
}