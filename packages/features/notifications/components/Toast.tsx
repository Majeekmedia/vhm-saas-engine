import React, { useEffect, useState } from 'react';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';
import { useNotifications } from '../hooks/useNotifications';
import { AppNotification } from '../types';

interface ToastProps {
  duration?: number;
}

export const ToastContainer: React.FC<ToastProps> = ({ duration = 5000 }) => {
  const { notifications, removeNotification, markAsRead } = useNotifications();
  // We only show unread notifications as toasts. Once dismissed or timed out, they stop being toasts.
  // We'll manage visible toasts locally synced with global unread notifications
  const [visibleToasts, setVisibleToasts] = useState<AppNotification[]>([]);

  // Sync new unread notifications to visible toasts
  useEffect(() => {
    const unread = notifications.filter(n => !n.read);
    // Add new unread to visible toasts if not already there
    setVisibleToasts(prev => {
      const existingIds = new Set(prev.map(t => t.id));
      const newToasts = unread.filter(n => !existingIds.has(n.id));
      return [...prev, ...newToasts];
    });
  }, [notifications]);

  // Handle auto-dismiss
  useEffect(() => {
    if (visibleToasts.length === 0) return;

    const timers = visibleToasts.map(toast => {
      return setTimeout(() => {
        handleDismiss(toast.id);
      }, duration);
    });

    return () => timers.forEach(clearTimeout);
  }, [visibleToasts, duration]);

  const handleDismiss = (id: string) => {
    setVisibleToasts(prev => prev.filter(t => t.id !== id));
    markAsRead(id);
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="h-6 w-6 text-green-400" />;
      case 'error':
        return <AlertCircle className="h-6 w-6 text-red-400" />;
      default:
        return <Info className="h-6 w-6 text-blue-400" />;
    }
  };

  if (visibleToasts.length === 0) return null;

  return (
    <div
      aria-live="assertive"
      className="pointer-events-none fixed inset-0 z-50 flex items-end px-4 py-6 sm:items-start sm:p-6"
    >
      <div className="flex w-full flex-col items-center space-y-4 sm:items-end">
        {visibleToasts.map((toast) => (
          <div
            key={toast.id}
            className="pointer-events-auto w-full max-w-sm overflow-hidden rounded-lg bg-white shadow-lg ring-1 ring-black ring-opacity-5 transition-all transform ease-out duration-300"
          >
            <div className="p-4">
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  {getIcon(toast.type)}
                </div>
                <div className="ml-3 w-0 flex-1 pt-0.5">
                  <p className="text-sm font-medium text-gray-900">{toast.title}</p>
                  <p className="mt-1 text-sm text-gray-500">{toast.message}</p>
                </div>
                <div className="ml-4 flex flex-shrink-0">
                  <button
                    type="button"
                    className="inline-flex rounded-md bg-white text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                    onClick={() => handleDismiss(toast.id)}
                  >
                    <span className="sr-only">Close</span>
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
