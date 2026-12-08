import { Activity, CircleHelp, Database, Dna, Layers, ShieldCheck, Users } from 'lucide-react'
import { useState } from 'react'
import { DashboardSelect } from '../components/DashboardSelect'
import { DatasetEmptyState } from '../components/DatasetEmptyState'
import { DemoDataBadge } from '../components/DemoDataBadge'
import { PageHeader } from '../components/PageHeader'
import { SummaryCard } from '../components/SummaryCard'
import '../styles/dashboard.css'

const preprocessingSteps = [
  { title: 'Data intake', detail: 'File inventory and structure review' },
  { title: 'Quality control', detail: 'Modality-specific quality checks' },
  { title: 'Normalization', detail: 'Method selection and parameter review' },
  { title: 'Cross-omics integration', detail: 'Aligning selected modality layers' },
]

const qualityChecks = [
  { label: 'Sequence integrity', icon: Dna },
  { label: 'Missing-value review', icon: CircleHelp },
  { label: 'Sample consistency', icon: Users },
  { label: 'Feature distributions', icon: Activity },
]

export function Analysis() {
  const [selectedDataset, setSelectedDataset] = useState('demo')

  return (
    <div className="dashboard-page analysis-dashboard">
      <PageHeader
        description="Review dataset context and workflow stages. This dashboard is a UI preview; no quality control or scientific analysis is performed."
        eyebrow="Workspace / Methods"
        title="Analysis"
      />

      <div className="dashboard-toolbar">
        <DashboardSelect
          id="analysis-dataset"
          label="Dataset"
          onChange={setSelectedDataset}
          options={[
            { value: 'demo', label: 'Demo multi-omics dataset' },
            { value: '', label: 'No dataset selected' },
          ]}
          value={selectedDataset}
        />
        {selectedDataset && <DemoDataBadge />}
      </div>

      {!selectedDataset ? (
        <DatasetEmptyState
          description="Select a dataset to review its overview and workflow. No real data is available in this phase."
          title="No dataset selected"
        />
      ) : (
        <>
          <div className="dashboard-demo-notice">
            <DemoDataBadge />
            <span>All values below are illustrative interface data, not measured dataset properties.</span>
          </div>

          <section aria-label="Demo dataset overview" className="analysis-overview">
            <div className="dataset-overview-heading">
              <div>
                <p className="section-kicker">Dataset overview</p>
                <h2>Demo multi-omics dataset</h2>
              </div>
              <span className="quality-state"><span className="state-dot state-dot-neutral" /> Quality not evaluated</span>
            </div>
            <div className="summary-grid">
              <SummaryCard detail="Genomics · Proteomics · Metabolomics" icon={Layers} label="Omics modalities" tone="teal" value="03" />
              <SummaryCard detail="Illustrative demo count" icon={Users} label="Samples" tone="cyan" value="24" />
              <SummaryCard detail="Illustrative demo count" icon={Database} label="Features" tone="navy" value="1,280" />
              <SummaryCard detail="No quality checks have run" icon={ShieldCheck} label="Dataset quality" tone="neutral" value="Not evaluated" />
            </div>
          </section>

          <section aria-labelledby="preprocessing-title" className="dashboard-section">
            <div className="dashboard-section-heading">
              <div>
                <p className="section-kicker">Workflow</p>
                <h2 id="preprocessing-title">Preprocessing steps</h2>
              </div>
              <span className="workflow-status-label">Not started</span>
            </div>
            <ol className="analysis-workflow-list">
              {preprocessingSteps.map((step, index) => (
                <li className="analysis-workflow-step" key={step.title}>
                  <span className="analysis-step-number">0{index + 1}</span>
                  <div className="analysis-step-copy">
                    <h3>{step.title}</h3>
                    <p>{step.detail}</p>
                  </div>
                  <span className="step-not-run">Not run</span>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="qc-title" className="dashboard-section">
            <div className="dashboard-section-heading">
              <div>
                <p className="section-kicker">Review panel</p>
                <h2 id="qc-title">Quality-control summary</h2>
              </div>
              <span className="workflow-status-label">Checks unavailable</span>
            </div>
            <div className="summary-grid qc-summary-grid">
              {qualityChecks.map(({ label, icon }) => (
                <SummaryCard detail="No QC result available" icon={icon} key={label} label={label} tone="neutral" value="Not evaluated" />
              ))}
            </div>
          </section>

          <section aria-labelledby="analysis-status-title" className="analysis-status-panel">
            <span className="analysis-status-icon"><Activity aria-hidden="true" size={19} /></span>
            <div>
              <p className="section-kicker">Analysis status</p>
              <h2 id="analysis-status-title">No analysis has been run</h2>
              <p>Analysis execution is not connected in this phase. No progress or results are being reported.</p>
            </div>
            <span className="workflow-status-label">Not started</span>
          </section>
        </>
      )}
    </div>
  )
}