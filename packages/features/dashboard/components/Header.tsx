import React from 'react';
import { Menu, Bell, User as UserIcon } from 'lucide-react';
import { useDashboard } from '../hooks/useDashboard';
import { DashboardConfig } from '../types';

interface HeaderProps {
  title?: string;
  config: DashboardConfig;
}

export const Header: React.FC<HeaderProps> = ({ title = 'Dashboard', config }) => {
  const { toggleSidebar } = useDashboard();

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-gray-200 bg-white px-4 shadow-sm sm:px-6 lg:px-8">
      <div className="flex flex-1 items-center">
        <button
          type="button"
          className="-ml-0.5 -mt-0.5 inline-flex h-12 w-12 items-center justify-center rounded-md text-gray-500 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500 md:hidden"
          onClick={toggleSidebar}
        >
          <span className="sr-only">Open sidebar</span>
          <Menu className="h-6 w-6" aria-hidden="true" />
        </button>
        <h1 className="ml-4 text-2xl font-semibold text-gray-900 md:ml-0">{title}</h1>
      </div>

      <div className="ml-4 flex items-center md:ml-6 space-x-4">
        {/* Optional Custom Action Buttons */}
        {config.headerActions && (
          <div className="hidden sm:flex items-center space-x-2">
            {config.headerActions}
          </div>
        )}

        {/* Notifications Placeholder */}
        <button
          type="button"
          className="rounded-full bg-white p-1 text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          <span className="sr-only">View notifications</span>
          <Bell className="h-6 w-6" aria-hidden="true" />
        </button>

        {/* User Profile / Avatar Placeholder */}
        <div className="relative flex items-center gap-x-4">
          <span className="hidden lg:flex lg:items-center">
            <span
              className="ml-4 text-sm font-semibold leading-6 text-gray-900"
              aria-hidden="true"
            >
              {config.user?.name || 'User'}
            </span>
          </span>
          <div className="flex items-center justify-center h-8 w-8 rounded-full bg-gray-200 object-cover">
            {config.user?.avatarUrl ? (
              <img
                className="h-8 w-8 rounded-full"
                src={config.user.avatarUrl}
                alt="User avatar"
              />
            ) : (
              <UserIcon className="h-4 w-4 text-gray-500" />
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
