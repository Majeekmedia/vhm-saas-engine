import React from 'react';
import { Sidebar } from '../components/Sidebar';
import { Header } from '../components/Header';
import { DashboardProvider } from '../hooks/useDashboard';
import { DashboardConfig } from '../types';

interface DashboardLayoutProps {
  children: React.ReactNode;
  config: DashboardConfig;
  title?: string;
}

const DashboardLayoutContent: React.FC<DashboardLayoutProps> = ({ children, config, title }) => {
  return (
    <div className="flex h-screen overflow-hidden bg-gray-50 text-gray-900 font-sans">
      <Sidebar config={config} />
      
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header title={title} config={config} />
        
        <main className="flex-1 overflow-y-auto px-4 py-8 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
};

export const DashboardLayout: React.FC<DashboardLayoutProps> = (props) => {
  return (
    <DashboardProvider>
      <DashboardLayoutContent {...props} />
    </DashboardProvider>
  );
};
