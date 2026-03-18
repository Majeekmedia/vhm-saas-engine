/**
 * @vhm/dashboard
 * 
 * Reusable Dashboard Feature Module strictly adhering to configuration-driven UI layout.
 * 
 * Example Usage:
 * =======================
 * import { Home, Settings, Users } from 'lucide-react';
 * import { DashboardLayout, DashboardConfig } from '@vhm/dashboard';
 * 
 * const config: DashboardConfig = {
 *   user: {
 *     name: 'John Doe',
 *     email: 'john@example.com',
 *     avatarUrl: 'https://github.com/shadcn.png'
 *   },
 *   navigation: [
 *     { label: 'Overview', route: '/dashboard', icon: <Home className="w-5 h-5" />, isActive: true },
 *     { label: 'Team', route: '/dashboard/team', icon: <Users className="w-5 h-5" /> },
 *     { label: 'Settings', route: '/dashboard/settings', icon: <Settings className="w-5 h-5" /> }
 *   ],
 *   headerActions: (
 *     <button className="px-3 py-1 bg-blue-600 text-white rounded-md text-sm">New Project</button>
 *   ),
 *   sidebarFooter: (
 *     <div className="text-xs text-gray-400 text-center">v1.0.0</div>
 *   )
 * };
 * 
 * export default function AppDashboard({ children }) {
 *   return (
 *     <DashboardLayout config={config} title="Overview">
 *       {children}
 *     </DashboardLayout>
 *   );
 * }
 * =======================
 */

export * from './components/Sidebar';
export * from './components/Header';
export * from './layouts/DashboardLayout';
export * from './hooks/useDashboard';
export * from './types';
