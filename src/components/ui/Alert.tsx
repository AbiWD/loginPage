import React from 'react';

type AlertVariant = 'error' | 'info' | 'success';

interface AlertProps {
  variant?: AlertVariant;
  children: React.ReactNode;
}

const variantClasses: Record<AlertVariant, string> = {
  error: 'bg-red-100 border-red-400 text-red-700',
  info: 'bg-blue-100 border-blue-400 text-blue-700',
  success: 'bg-green-100 border-green-400 text-green-700',
};

const Alert: React.FC<AlertProps> = ({ variant = 'info', children }) => {
  return (
    <div className={`border px-4 py-3 rounded mb-4 ${variantClasses[variant]}`}>
      {children}
    </div>
  );
};

export default Alert;
