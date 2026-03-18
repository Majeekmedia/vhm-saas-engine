import React from 'react';

export type NavigationItem = {
  label: string;
  route: string;
  icon?: React.ReactNode;
  children?: NavigationItem[];
  isActive?: boolean;
};

export type DashboardConfig = {
  navigation: NavigationItem[];
  user?: {
    name: string;
    email: string;
    avatarUrl?: string;
  };
  headerActions?: React.ReactNode;
  sidebarFooter?: React.ReactNode;
};

export type DashboardContextType = {
  isOpen: boolean;
  toggleSidebar: () => void;
  closeSidebar: () => void;
  openSidebar: () => void;
  isMobile: boolean;
};
