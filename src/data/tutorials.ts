export type Tutorial = {
  id: string
  title: string
  category: string
  description: string
  readTime: string
  keywords: string[]
  introduction: string
  keyPoints: string[]
}

export const tutorials: Tutorial[] = [
  {
    id: 'multi-omics-introduction', title: 'Introduction to Multi-Omics', category: 'Foundations',
    description: 'Learn how different molecular data types can provide complementary views of a biological system.',
    readTime: '4 min preview', keywords: ['integration', 'genomics', 'proteomics', 'metabolomics'],
    introduction: 'Multi-omics research brings together measurements from more than one molecular layer. The goal is to ask how those layers relate in the context of a study, while keeping each data type and its limitations visible.',
    keyPoints: ['Genomics, proteomics, and metabolomics measure different things.', 'Study design and sample matching matter when combining layers.', 'Integration supports new questions; it does not guarantee a single explanation.'],
  },
  {
    id: 'genomics-fundamentals', title: 'Genomics Fundamentals', category: 'Omics basics',
    description: 'Get oriented to DNA sequence data, variants, reference genomes, and common file types.',
    readTime: '5 min preview', keywords: ['DNA', 'FASTQ', 'FASTA', 'VCF', 'sequence'],
    introduction: 'Genomics studies the information encoded in DNA. A typical analysis may involve sequence reads, a reference genome, and derived records such as variant calls, but the exact workflow depends on the experiment and data provenance.',
    keyPoints: ['FASTQ commonly stores reads and quality scores.', 'Reference builds should be recorded and matched across files.', 'A variant file is a derived representation, not the original sequence data.'],
  },
  {
    id: 'proteomics-fundamentals', title: 'Proteomics Fundamentals', category: 'Omics basics',
    description: 'Explore how protein identity, abundance, and mass-spectrometry measurements are represented.',
    readTime: '5 min preview', keywords: ['protein', 'mass spectrometry', 'mzML', 'peptide'],
    introduction: 'Proteomics examines proteins and their properties in a biological sample. Mass spectrometry is one common measurement approach, and its output can pass through several identification and quantification steps before it becomes a protein-level table.',
    keyPoints: ['Peptides are often measured before protein-level summaries are inferred.', 'Missingness and measurement range can vary across experiments.', 'Record instrument and processing context when available.'],
  },
  {
    id: 'metabolomics-fundamentals', title: 'Metabolomics Fundamentals', category: 'Omics basics',
    description: 'Meet small-molecule measurements and the practical context behind metabolomics tables.',
    readTime: '4 min preview', keywords: ['metabolite', 'small molecule', 'mass spectrometry', 'chromatography'],
    introduction: 'Metabolomics studies small molecules in biological samples. Measurements are influenced by sample handling, instrument methods, and identification confidence, so metadata and careful interpretation are essential parts of the picture.',
    keyPoints: ['A measured feature is not always an identified metabolite.', 'Retention time and mass-spectral context can support annotation.', 'Collection and storage conditions can affect measurements.'],
  },
  {
    id: 'preprocessing-quality-control', title: 'Data Preprocessing and Quality Control', category: 'Workflows',
    description: 'Understand why inspection, filtering, and normalization choices should be documented.',
    readTime: '6 min preview', keywords: ['QC', 'quality control', 'normalization', 'missing values', 'preprocessing'],
    introduction: 'Preprocessing organizes measurements into a form suitable for a particular analysis. Quality control is a set of checks that helps characterize data and identify issues; it is not a guarantee that a dataset is error-free.',
    keyPoints: ['Check sample identifiers and metadata alignment before combining tables.', 'Review missingness, distributions, and modality-specific quality measures.', 'Document filtering and normalization choices rather than treating them as universal.'],
  },
  {
    id: 'pca-statistical-analysis', title: 'PCA and Statistical Analysis', category: 'Analysis concepts',
    description: 'Build an introductory understanding of principal components and exploratory comparisons.',
    readTime: '6 min preview', keywords: ['PCA', 'statistics', 'variance', 'components', 'exploratory'],
    introduction: 'Principal component analysis (PCA) is an exploratory method that represents variation in a dataset using a smaller number of derived axes. A plot can help inspect structure, but it does not by itself establish a cause, a group difference, or a biological finding.',
    keyPoints: ['Scaling and feature selection influence the representation.', 'Component axes summarize variation and may not map to one biological factor.', 'Statistical tests need assumptions and study design considered separately.'],
  },
  {
    id: 'histopathology-image-analysis', title: 'Histopathology Image Analysis', category: 'Imaging',
    description: 'A beginner introduction to tissue-image context, regions, annotations, and image-derived features.',
    readTime: '5 min preview', keywords: ['histopathology', 'tissue', 'image', 'spatial', 'annotation'],
    introduction: 'Histopathology images capture tissue morphology and spatial context. Digital image analysis may describe regions or structures, but image-derived measurements should be interpreted alongside acquisition details and expert annotation.',
    keyPoints: ['Image resolution, staining, and scanning affect downstream processing.', 'Annotations provide context but can vary between reviewers.', 'Linking image and molecular data requires reliable sample and region identifiers.'],
  },
  {
    id: 'multimodal-machine-learning', title: 'Multimodal Machine Learning', category: 'Integration',
    description: 'Learn the basic idea of combining distinct data modalities in a single modeling workflow.',
    readTime: '6 min preview', keywords: ['multimodal', 'machine learning', 'integration', 'features', 'validation'],
    introduction: 'Multimodal machine learning uses two or more kinds of input, such as molecular measurements and images. Different strategies combine data at different stages, and the appropriate approach depends on the scientific question, available samples, and validation design.',
    keyPoints: ['Early, intermediate, and late fusion make different assumptions.', 'Missing modalities and unmatched samples need explicit handling.', 'Validation must avoid leakage between related samples or study groups.'],
  },
  {
    id: 'quantum-machine-learning', title: 'Quantum Machine Learning Fundamentals', category: 'Emerging methods',
    description: 'An introductory, non-technical orientation to quantum computing concepts used in ML research.',
    readTime: '5 min preview', keywords: ['quantum', 'qubits', 'machine learning', 'emerging'],
    introduction: 'Quantum machine learning explores how quantum information processing might be used in machine-learning methods. It is an active research area, and proposed techniques require careful comparison with classical baselines and current hardware constraints.',
    keyPoints: ['Qubits and gates are the basic language of quantum circuits.', 'Many proposed methods remain experimental or hardware-limited.', 'No performance advantage should be assumed without appropriate evidence.'],
  },
]