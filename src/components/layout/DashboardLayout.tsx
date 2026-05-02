import React, { ReactNode } from 'react';
import Navigation from './Navigation';
import { PageShell } from '../ui';

interface DashboardLayoutProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children, title, subtitle }) => {
  return (
    <PageShell title={title} subtitle={subtitle} backgroundClass="bg-gray-50">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        {children}
      </main>
    </PageShell>
  );
};
