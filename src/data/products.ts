/**
 * Extracted from the actual Databricks E2 Dogfood nav screenshot provided by the user on 2026-05-21.
 * Screenshot was cut off below "Models"; Serving, Vector Search, and Monitoring are inferred.
 * Apps, Notebooks, Pipelines, and Lakebase added from brick food runthroughs (not in visible nav slice).
 */

export type ProductSection = 'top' | 'sql' | 'data-engineering' | 'ai-ml'

export type ProductCategory =
  | 'Platform'
  | 'SQL & Analytics'
  | 'Data Engineering'
  | 'AI/ML'
  | 'Governance'
  | 'Lakebase'

export interface Product {
  id: string
  name: string
  section: ProductSection
  sectionLabel: '' | 'SQL' | 'Data Engineering' | 'AI/ML'
  category: ProductCategory
  blurb: string
  iconHint?: string
}

export const products: Product[] = [
  // —— Top (no section header) ——
  {
    id: 'workspace',
    name: 'Workspace',
    section: 'top',
    sectionLabel: '',
    category: 'Platform',
    blurb: 'Home base for files, folders, and workspace settings.',
    iconHint: 'home',
  },
  {
    id: 'recents',
    name: 'Recents',
    section: 'top',
    sectionLabel: '',
    category: 'Platform',
    blurb: 'Recently opened notebooks, queries, dashboards, and files.',
    iconHint: 'clock',
  },
  {
    id: 'catalog',
    name: 'Catalog',
    section: 'top',
    sectionLabel: '',
    category: 'Governance',
    blurb: 'Browse Unity Catalog schemas, tables, volumes, and lineage.',
    iconHint: 'search',
  },
  {
    id: 'jobs-and-pipelines',
    name: 'Jobs & Pipelines',
    section: 'top',
    sectionLabel: '',
    category: 'Data Engineering',
    blurb: 'Orchestrate jobs, pipelines, and scheduled workloads.',
    iconHint: 'git-branch',
  },
  {
    id: 'compute',
    name: 'Compute',
    section: 'top',
    sectionLabel: '',
    category: 'Platform',
    blurb: 'Clusters, SQL warehouses, and pool configuration.',
    iconHint: 'server',
  },
  {
    id: 'discover',
    name: 'Discover',
    section: 'top',
    sectionLabel: '',
    category: 'Platform',
    blurb: 'Search and discover assets across the workspace (Beta).',
    iconHint: 'compass',
  },
  {
    id: 'marketplace',
    name: 'Marketplace',
    section: 'top',
    sectionLabel: '',
    category: 'Platform',
    blurb: 'Discover and consume third-party datasets.',
    iconHint: 'store',
  },
  // added from brick food PE31 — not in visible nav
  {
    id: 'apps',
    name: 'Apps',
    section: 'top',
    sectionLabel: '',
    category: 'Platform',
    blurb: 'Build and deploy custom data applications in the workspace.',
    iconHint: 'app-window',
  },

  // —— SQL ——
  {
    id: 'sql-editor',
    name: 'SQL Editor',
    section: 'sql',
    sectionLabel: 'SQL',
    category: 'SQL & Analytics',
    blurb: 'Ad-hoc queries against lakehouse tables with Assistant support.',
    iconHint: 'terminal',
  },
  {
    id: 'queries',
    name: 'Queries',
    section: 'sql',
    sectionLabel: 'SQL',
    category: 'SQL & Analytics',
    blurb: 'Saved and shared SQL queries.',
    iconHint: 'file-code',
  },
  {
    id: 'dashboards',
    name: 'Dashboards',
    section: 'sql',
    sectionLabel: 'SQL',
    category: 'SQL & Analytics',
    blurb: 'AI/BI dashboards and visualizations.',
    iconHint: 'chart-bar',
  },
  {
    id: 'genie-spaces',
    name: 'Genie Spaces',
    section: 'sql',
    sectionLabel: 'SQL',
    category: 'SQL & Analytics',
    blurb: 'Natural-language Q&A over governed data spaces.',
    iconHint: 'sparkles',
  },
  {
    id: 'alerts',
    name: 'Alerts',
    section: 'sql',
    sectionLabel: 'SQL',
    category: 'SQL & Analytics',
    blurb: 'Threshold-based notifications on query results.',
    iconHint: 'bell',
  },
  {
    id: 'query-history',
    name: 'Query History',
    section: 'sql',
    sectionLabel: 'SQL',
    category: 'SQL & Analytics',
    blurb: 'Audit trail of past SQL query executions.',
    iconHint: 'history',
  },
  {
    id: 'sql-warehouses',
    name: 'SQL Warehouses',
    section: 'sql',
    sectionLabel: 'SQL',
    category: 'SQL & Analytics',
    blurb: 'Serverless and classic warehouses for BI workloads.',
    iconHint: 'database',
  },

  // —— Data Engineering ——
  {
    id: 'runs',
    name: 'Runs',
    section: 'data-engineering',
    sectionLabel: 'Data Engineering',
    category: 'Data Engineering',
    blurb: 'Monitor and inspect pipeline and job run history.',
    iconHint: 'activity',
  },
  {
    id: 'data-ingestion',
    name: 'Data Ingestion',
    section: 'data-engineering',
    sectionLabel: 'Data Engineering',
    category: 'Data Engineering',
    blurb: 'Managed connectors and ingestion pipelines.',
    iconHint: 'waves',
  },
  {
    id: 'visual-data-prep',
    name: 'Visual data prep',
    section: 'data-engineering',
    sectionLabel: 'Data Engineering',
    category: 'Data Engineering',
    blurb: 'No-code data transformation and preparation.',
    iconHint: 'wand',
  },
  // added from brick food PE68/PE39 — not in visible nav
  {
    id: 'notebooks',
    name: 'Notebooks',
    section: 'data-engineering',
    sectionLabel: 'Data Engineering',
    category: 'Data Engineering',
    blurb: 'Interactive notebooks for exploration and development.',
    iconHint: 'book',
  },
  // added from brick food PE68/PE39 — SDP sync & materialized views
  {
    id: 'pipelines',
    name: 'Pipelines',
    section: 'data-engineering',
    sectionLabel: 'Data Engineering',
    category: 'Data Engineering',
    blurb: 'Spark Declarative Pipelines for ETL and synced tables.',
    iconHint: 'pipeline',
  },

  // —— AI/ML ——
  {
    id: 'playground',
    name: 'Playground',
    section: 'ai-ml',
    sectionLabel: 'AI/ML',
    category: 'AI/ML',
    blurb: 'Experiment with foundation models and prompts.',
    iconHint: 'sparkles',
  },
  {
    id: 'agents',
    name: 'Agents',
    section: 'ai-ml',
    sectionLabel: 'AI/ML',
    category: 'AI/ML',
    blurb: 'Build and deploy custom AI agents.',
    iconHint: 'bot',
  },
  {
    id: 'ai-gateway',
    name: 'AI Gateway',
    section: 'ai-ml',
    sectionLabel: 'AI/ML',
    category: 'AI/ML',
    blurb: 'Govern and route LLM API traffic.',
    iconHint: 'shield',
  },
  {
    id: 'experiments',
    name: 'Experiments',
    section: 'ai-ml',
    sectionLabel: 'AI/ML',
    category: 'AI/ML',
    blurb: 'Track ML runs, parameters, and metrics.',
    iconHint: 'flask',
  },
  {
    id: 'features',
    name: 'Features',
    section: 'ai-ml',
    sectionLabel: 'AI/ML',
    category: 'AI/ML',
    blurb: 'Feature tables for training and serving.',
    iconHint: 'layers',
  },
  {
    id: 'models',
    name: 'Models',
    section: 'ai-ml',
    sectionLabel: 'AI/ML',
    category: 'AI/ML',
    blurb: 'Registered models and version lifecycle.',
    iconHint: 'box',
  },
  // inferred-not-visible-in-screenshot
  {
    id: 'serving',
    name: 'Serving',
    section: 'ai-ml',
    sectionLabel: 'AI/ML',
    category: 'AI/ML',
    blurb: 'Real-time and batch model inference endpoints.',
    iconHint: 'rocket',
  },
  // inferred-not-visible-in-screenshot
  {
    id: 'vector-search',
    name: 'Vector Search',
    section: 'ai-ml',
    sectionLabel: 'AI/ML',
    category: 'AI/ML',
    blurb: 'Similarity search over embedding indexes.',
    iconHint: 'vector',
  },
  // inferred-not-visible-in-screenshot
  {
    id: 'monitoring',
    name: 'Monitoring',
    section: 'ai-ml',
    sectionLabel: 'AI/ML',
    category: 'AI/ML',
    blurb: 'Data quality and drift monitoring at scale.',
    iconHint: 'activity',
  },

  // added from brick food PE68 — not in visible nav
  {
    id: 'lakebase',
    name: 'Lakebase',
    section: 'top',
    sectionLabel: '',
    category: 'Lakebase',
    blurb: 'Operational Postgres synced from Delta Lake tables.',
    iconHint: 'database',
  },
]

export const productById = Object.fromEntries(
  products.map((p) => [p.id, p]),
) as Record<string, Product>

export const sectionOrder: ProductSection[] = [
  'top',
  'sql',
  'data-engineering',
  'ai-ml',
]

export const sectionLabels: Record<ProductSection, string> = {
  top: '',
  sql: 'SQL',
  'data-engineering': 'Data Engineering',
  'ai-ml': 'AI/ML',
}

export const productsBySection = sectionOrder.reduce<
  Record<ProductSection, Product[]>
>(
  (acc, section) => {
    acc[section] = products.filter((p) => p.section === section)
    return acc
  },
  {} as Record<ProductSection, Product[]>,
)

export const categoryOrder: ProductCategory[] = [
  'Platform',
  'SQL & Analytics',
  'Data Engineering',
  'AI/ML',
  'Governance',
  'Lakebase',
]

export const productsByCategory = products.reduce<
  Record<ProductCategory, Product[]>
>(
  (acc, product) => {
    if (!acc[product.category]) acc[product.category] = []
    acc[product.category].push(product)
    return acc
  },
  {} as Record<ProductCategory, Product[]>,
)
