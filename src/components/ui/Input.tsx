import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = '', ...rest }, ref) => {
    const baseClass = 'shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline';
    const errorClass = error ? 'border-red-500' : '';

    return (
      <div className="mb-4">
        <label htmlFor={rest.id} className="block text-gray-700 text-sm font-bold mb-2">
          {label}
        </label>
        <input
          ref={ref}
          className={`${baseClass} ${errorClass} ${className}`.trim()}
          {...rest}
        />
        {error && <p className="text-red-500 text-xs italic mt-1">{error}</p>}
      </div>
    );
  },
);

Input.displayName = 'Input';

export default Input;
