import {
  Activity,
  BarChart3,
  BookOpen,
  CircleHelp,
  LayoutDashboard,
  Upload,
  type LucideIcon,
} from 'lucide-react'

export type NavigationItem = {
  label: string
  path: string
  icon: LucideIcon
}

export const workspaceNavigation: NavigationItem[] = [
  { label: 'Home', path: '/', icon: LayoutDashboard },
  { label: 'Data Upload', path: '/upload', icon: Upload },
  { label: 'Analysis', path: '/analysis', icon: Activity },
  { label: 'Visualizations', path: '/visualizations', icon: BarChart3 },
]

export const resourceNavigation: NavigationItem[] = [
  { label: 'Tutorials', path: '/tutorials', icon: BookOpen },
  { label: 'About', path: '/about', icon: CircleHelp },
]

export const allNavigation = [...workspaceNavigation, ...resourceNavigation]