import React, { useState } from 'react';
import LoginForm from '../components/LoginForm';
import { useDispatch, useSelector } from 'react-redux';
import { useLoginMutation } from '../hooks/auth/useAuthQuery';
import { setUser } from '../store/authSlice';
import { useNavigate, Navigate } from 'react-router-dom';
import { Card } from '../components/ui';
import { AuthLayout } from '../components/layout/AuthLayout';
import type { LoginFormData } from '../types';
import type { RootState } from '../store/store';

const LoginPage: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const loginMutation = useLoginMutation();
  const [localError, setLocalError] = useState<string | null>(null);
  
  const { isAuthenticated, user, isLoading: isAuthLoading } = useSelector((state: RootState) => state.auth);

  if (isAuthenticated && user) {
    return <Navigate to={user.role === 'admin' ? '/admin' : '/user'} replace />;
  }

  const handleLogin = async (data: LoginFormData) => {
    try {
      setLocalError(null);
      const userResult = await loginMutation.mutateAsync(data);
      dispatch(setUser(userResult));
      navigate(userResult.role === 'admin' ? '/admin' : '/user');
    } catch (err: any) {
      setLocalError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <AuthLayout>
      <Card className="w-full max-w-md">
        <LoginForm 
          onLogin={handleLogin} 
          isLoading={isAuthLoading || loginMutation.isPending} 
          error={localError || (loginMutation.error as any)?.response?.data?.message} 
        />
      </Card>
    </AuthLayout>
  );
};

export default LoginPage;
