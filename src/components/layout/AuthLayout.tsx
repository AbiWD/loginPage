import React, { ReactNode } from 'react';
import { PageShell } from '../ui';

interface AuthLayoutProps {
  children: ReactNode;
}

export const AuthLayout: React.FC<AuthLayoutProps> = ({ children }) => {
  return (
    <PageShell backgroundClass="bg-gray-100">
      <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
        {children}
      </div>
    </PageShell>
  );
};
