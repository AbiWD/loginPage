import React from 'react';

interface PageShellProps {
  title?: string;
  subtitle?: string;
  backgroundClass?: string;
  children: React.ReactNode;
  className?: string;
}

const PageShell: React.FC<PageShellProps> = ({
  title,
  subtitle,
  backgroundClass = 'bg-gray-50',
  className = '',
  children,
}) => {
  return (
    <div className={`min-h-screen ${backgroundClass}`}>
      <div className={`container mx-auto px-4 py-8 ${className}`.trim()}>
        {(title || subtitle) && (
          <div className="mb-8">
            {title && <h1 className="text-3xl font-bold text-gray-900">{title}</h1>}
            {subtitle && <p className="mt-2 text-gray-600">{subtitle}</p>}
          </div>
        )}
        {children}
      </div>
    </div>
  );
};

export default PageShell;
