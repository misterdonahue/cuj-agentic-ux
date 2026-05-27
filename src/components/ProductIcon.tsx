import type { LucideIcon } from 'lucide-react'
import {
  Activity,
  AppWindow,
  Bell,
  Bot,
  Box,
  Boxes,
  ChartColumn,
  Clock,
  Compass,
  Database,
  FileCode,
  GitBranch,
  History,
  House,
  Layers,
  LayoutDashboard,
  Library,
  Network,
  Notebook,
  Radar,
  Rocket,
  Search,
  Server,
  Shield,
  Sparkles,
  Store,
  Terminal,
  TestTube,
  Waves,
  Workflow,
} from 'lucide-react'

const iconByProductId: Record<string, LucideIcon> = {
  // —— Top ——
  workspace: House,
  recents: Clock,
  catalog: Library,
  'jobs-and-pipelines': Workflow,
  compute: Server,
  discover: Compass,
  marketplace: Store,
  apps: AppWindow,
  lakebase: Database,

  // —— SQL ——
  'sql-editor': Terminal,
  queries: FileCode,
  dashboards: LayoutDashboard,
  'genie-spaces': Sparkles,
  alerts: Bell,
  'query-history': History,
  'sql-warehouses': Database,

  // —— Data Engineering ——
  runs: Activity,
  'data-ingestion': Waves,
  'visual-data-prep': Boxes,
  notebooks: Notebook,
  pipelines: GitBranch,

  // —— AI/ML ——
  playground: Sparkles,
  agents: Bot,
  'ai-gateway': Shield,
  experiments: TestTube,
  features: Layers,
  models: Box,
  serving: Rocket,
  'vector-search': Radar,
  monitoring: ChartColumn,
}

const FallbackIcon = Search
const NetworkIcon = Network

export function ProductIcon({
  productId,
  className,
  strokeWidth = 1.75,
}: {
  productId: string
  className?: string
  strokeWidth?: number
}) {
  const Icon = iconByProductId[productId] ?? FallbackIcon
  return <Icon className={className} strokeWidth={strokeWidth} aria-hidden />
}

export { NetworkIcon }
