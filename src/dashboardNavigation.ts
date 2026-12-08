export type DashboardTab = 'home' | 'clients' | 'tasks' | 'analytics'
export const dashboardTabs: DashboardTab[] = ['home', 'clients', 'tasks', 'analytics']
export function readDashboardTab(): DashboardTab { return dashboardTabs.find(tab => window.location.hash === `#${tab}`) ?? 'home' }
