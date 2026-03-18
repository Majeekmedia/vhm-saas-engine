import React from 'react';
import { useDashboard } from '../hooks/useDashboard';
import { DashboardConfig } from '../types';

interface SidebarProps {
  config: DashboardConfig;
}

export const Sidebar: React.FC<SidebarProps> = ({ config }) => {
  const { isOpen, closeSidebar, isMobile } = useDashboard();

  return (
    <>
      {/* Mobile overlay */}
      {isMobile && isOpen && (
        <div
          className="fixed inset-0 z-40 bg-gray-900/50 transition-opacity"
          onClick={closeSidebar}
          aria-hidden="true"
        />
      )}

      {/* Sidebar container */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-white border-r border-gray-200 transition-transform duration-300 ease-in-out md:static md:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center h-16 px-6 border-b border-gray-200">
          <span className="text-xl font-bold text-gray-900">Platform</span>
        </div>

        <nav className="flex-1 overflow-y-auto py-4">
          <ul className="px-3 space-y-1">
            {config.navigation.map((item, idx) => (
              <li key={idx}>
                {/* 
                  Note: A real app will wrap this in a Link component like next/link or react-router-dom Link.
                  Since we must not handle routing directly or assume app-specific routing,
                  we provide this anchor structure. Consumers should inject customized links if needed,
                  or simply use this layout within standard routing.
                */}
                <a
                  href={item.route}
                  className={`flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                    item.isActive
                      ? 'bg-gray-100 text-gray-900'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                  onClick={() => {
                    if (isMobile) {
                      closeSidebar();
                    }
                  }}
                >
                  {item.icon && (
                    <span className="mr-3 flex-shrink-0 text-gray-400">
                      {item.icon}
                    </span>
                  )}
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {config.sidebarFooter && (
          <div className="p-4 border-t border-gray-200">
            {config.sidebarFooter}
          </div>
        )}
      </aside>
    </>
  );
};
