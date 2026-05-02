import { useMutation, useQuery } from '@tanstack/react-query';
import { login, getMe, logout } from '../../services/authService';
import type { LoginFormData } from '../../types';

export const useLoginMutation = () => {
  return useMutation({
    mutationFn: (data: LoginFormData) => login({ email: data.username, password: data.password }),
  });
};

export const useGetMeQuery = () => {
  return useQuery({
    queryKey: ['auth', 'me'],
    queryFn: getMe,
    staleTime: 5 * 60 * 1000,
    retry: false,
  });
};

export const useLogoutMutation = () => {
  return useMutation({
    mutationFn: logout,
  });
};
