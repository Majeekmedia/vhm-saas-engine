/**
 * @vhm/notifications
 * 
 * Reusable Notifications Feature Module for Toast and Notification Center logic.
 * 
 * Example Usage:
 * =======================
 * import { NotificationProvider, useNotifications, ToastContainer, NotificationBell } from '@vhm/notifications';
 * 
 * // Top Level Layout wrapper:
 * export default function AppLayout({ children }) {
 *   return (
 *     <NotificationProvider>
 *       {children}
 *       <ToastContainer duration={5000} />
 *     </NotificationProvider>
 *   );
 * }
 * 
 * // Triggering notifications inside components:
 * function CustomAction() {
 *   const { addNotification } = useNotifications();
 * 
 *   const doAction = () => {
 *     addNotification({
 *       title: 'Success!',
 *       message: 'Action completed successfully.',
 *       type: 'success' // or 'error', 'info'
 *     });
 *   };
 * 
 *   return <button onClick={doAction}>Execute</button>;
 * }
 * 
 * // Integrating NotificationBell in Header:
 * function Header() {
 *   return (
 *     <header className="flex justify-between items-center p-4">
 *        <h1>App</h1>
 *        <NotificationBell />
 *     </header>
 *   );
 * }
 * =======================
 */

export * from './components/Toast';
export * from './components/NotificationBell';
export * from './hooks/useNotifications';
export * from './types';
