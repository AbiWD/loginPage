import React from 'react';
import { useLoginForm } from '../hooks/useLoginForm';
import { Button, Input, Alert } from './ui';
import type { LoginFormData } from '../types';

interface LoginFormProps {
  onLogin: (data: LoginFormData) => Promise<void>;
  isLoading: boolean;
  error: string | null;
}

const LoginForm: React.FC<LoginFormProps> = ({ onLogin, isLoading, error }) => {
  const { formData, errors, handleInputChange, handleSubmit } = useLoginForm();

  const handleFormSubmit = async (e: React.FormEvent) => {
    await handleSubmit(e, onLogin);
  };

  return (
    <>
      <h2 className="text-2xl font-bold text-center mb-6">Login</h2>

      {error && <Alert variant="error">{error}</Alert>}

      <form onSubmit={handleFormSubmit}>
        <Input
          id="username"
          name="username"
          label="Username"
          value={formData.username}
          onChange={handleInputChange}
          error={errors.username}
          disabled={isLoading}
          required
        />

        <Input
          id="password"
          name="password"
          label="Password"
          type="password"
          value={formData.password}
          onChange={handleInputChange}
          error={errors.password}
          disabled={isLoading}
          required
        />

        <div className="flex items-center justify-between">
          <Button type="submit" disabled={isLoading} className="w-full">
            {isLoading ? 'Signing In...' : 'Sign In'}
          </Button>
        </div>
      </form>

      <div className="mt-4 text-sm text-gray-600 text-center">
        <p>Admin Login: Admin / Admin@123</p>
        <p>User Login: User / User@123</p>
      </div>
    </>
  );
};

export default LoginForm;
