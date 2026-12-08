import { Download, SlidersHorizontal } from 'lucide-react'
import { useState } from 'react'
import { ChartPanel } from '../components/ChartPanel'
import { DashboardSelect } from '../components/DashboardSelect'
import { DatasetEmptyState } from '../components/DatasetEmptyState'
import { DemoDataBadge } from '../components/DemoDataBadge'
import { PageHeader } from '../components/PageHeader'
import { ClusterDemoChart } from '../components/charts/ClusterDemoChart'
import { ExpressionHeatmap } from '../components/charts/ExpressionHeatmap'
import { PcaDemoChart } from '../components/charts/PcaDemoChart'
import '../styles/dashboard.css'

type VisualizationType = 'overview' | 'pca' | 'heatmap' | 'clustering'

export function Visualizations() {
  const [selectedDataset, setSelectedDataset] = useState('demo')
  const [visualizationType, setVisualizationType] = useState<VisualizationType>('overview')
  const [featureType, setFeatureType] = useState('Gene')
  const [palette, setPalette] = useState<'teal' | 'blue'>('teal')
  const [showAxisLabels, setShowAxisLabels] = useState(true)

  const showChart = (type: Exclude<VisualizationType, 'overview'>) => (
    visualizationType === 'overview' || visualizationType === type
  )

  return (
    <div className="dashboard-page visualization-dashboard">
      <PageHeader
        description="Explore modular visualization previews. The figures below are illustrative demo displays, not computed analyses."
        eyebrow="Workspace / Explore"
        title="Visualizations"
      />

      <section aria-label="Visualization controls" className="visualization-toolbar card">
        <DashboardSelect
          id="visualization-dataset"
          label="Dataset"
          onChange={setSelectedDataset}
          options={[
            { value: 'demo', label: 'Demo multi-omics dataset' },
            { value: '', label: 'No dataset selected' },
          ]}
          value={selectedDataset}
        />
        <DashboardSelect
          id="visualization-type"
          label="Visualization type"
          onChange={(value) => setVisualizationType(value as VisualizationType)}
          options={[
            { value: 'overview', label: 'Overview' },
            { value: 'pca', label: 'PCA plot' },
            { value: 'heatmap', label: 'Expression heatmap' },
            { value: 'clustering', label: 'Clustering visualization' },
          ]}
          value={visualizationType}
        />
        <div className="export-placeholder-group" aria-label="Export controls, placeholders">
          <button className="btn btn-secondary export-placeholder" disabled title="Image export will be available in a later phase" type="button">
            <Download aria-hidden="true" size={15} /> Export image · later phase
          </button>
          <button className="btn btn-secondary export-placeholder" disabled title="Data export will be available in a later phase" type="button">
            Export data · later phase
          </button>
        </div>
      </section>

      <div className="visualization-context-row">
        {selectedDataset && <DemoDataBadge />}
        <p>Static examples only. No PCA, clustering, or expression calculations are performed.</p>
      </div>

      {!selectedDataset ? (
        <DatasetEmptyState
          description="Choose the demo dataset to preview chart layouts. No real dataset is connected in this phase."
          title="Select a dataset to view visualizations"
        />
      ) : (
        <div className="visualization-layout">
          <aside aria-labelledby="chart-settings-title" className="chart-settings card">
            <div className="chart-settings-heading">
              <SlidersHorizontal aria-hidden="true" size={17} />
              <h2 id="chart-settings-title">Chart settings</h2>
            </div>
            <DashboardSelect
              id="feature-type"
              label="Feature label"
              onChange={setFeatureType}
              options={[
                { value: 'Gene', label: 'Genes' },
                { value: 'Protein', label: 'Proteins' },
                { value: 'Metabolite', label: 'Metabolites' },
              ]}
              value={featureType}
            />
            <DashboardSelect
              id="heatmap-palette"
              label="Heatmap palette"
              onChange={(value) => setPalette(value as 'teal' | 'blue')}
              options={[
                { value: 'teal', label: 'Teal · navy' },
                { value: 'blue', label: 'Cyan · blue' },
              ]}
              value={palette}
            />
            <label className="axis-label-toggle" htmlFor="show-axis-labels">
              <input checked={showAxisLabels} id="show-axis-labels" onChange={(event) => setShowAxisLabels(event.target.checked)} type="checkbox" />
              <span>Show axis labels</span>
            </label>
            <p className="settings-note">Settings change the illustrative display only.</p>
          </aside>

          <div className={`visual-chart-grid${visualizationType === 'overview' ? ' visual-chart-grid-overview' : ''}`}>
            {showChart('pca') && (
              <ChartPanel
                className="visual-chart-panel chart-panel-pca"
                description="Demo coordinates shown for layout preview."
                note="Illustrative scatter display only. No PCA calculation or group interpretation is available."
                title="PCA plot"
              >
                <PcaDemoChart showAxisLabels={showAxisLabels} />
              </ChartPanel>
            )}
            {showChart('heatmap') && (
              <ChartPanel
                className="visual-chart-panel"
                description="Generic feature and sample labels; display values are illustrative."
                note="Color blocks are sample display values, not measured expression or scaled results."
                title="Expression heatmap"
              >
                <ExpressionHeatmap featureType={featureType} palette={palette} showAxisLabels={showAxisLabels} />
              </ChartPanel>
            )}
            {showChart('clustering') && (
              <ChartPanel
                className="visual-chart-panel"
                description="A static tree-style example for the clustering view."
                note="Illustrative branch layout only. No clustering method has been run."
                title="Clustering visualization"
              >
                <ClusterDemoChart />
              </ChartPanel>
            )}
          </div>
        </div>
      )}
    </div>
  )
}