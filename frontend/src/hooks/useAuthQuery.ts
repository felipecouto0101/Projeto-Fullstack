import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/api';

interface User {
  id: string;
  email: string;
  name: string;
}

export const useAuthQuery = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const { data: user, isLoading } = useQuery({
    queryKey: ['auth', 'profile'],
    queryFn: async () => {
      const token = localStorage.getItem('token');
      if (!token) return null;
      
      try {
        const response = await authService.getProfile();
        localStorage.setItem('user', JSON.stringify(response.data));
        return response.data;
      } catch {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        return null;
      }
    },
    enabled: !!localStorage.getItem('token'),
    initialData: () => {
      const savedUser = localStorage.getItem('user');
      return savedUser ? JSON.parse(savedUser) : null;
    },
  });

  const loginMutation = useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) =>
      authService.login(email, password),
    onSuccess: (response) => {
      localStorage.setItem('token', response.data.access_token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      queryClient.setQueryData(['auth', 'profile'], response.data.user);
    },
  });

  const registerMutation = useMutation({
    mutationFn: (params: { name: string; email: string; password: string }) =>
      authService.register(params.name, params.email, params.password),
    onSuccess: (response) => {
      localStorage.setItem('token', response.data.access_token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      queryClient.setQueryData(['auth', 'profile'], response.data.user);
    },
  });

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    queryClient.setQueryData(['auth', 'profile'], null);
    queryClient.invalidateQueries({ queryKey: ['auth'] });
    navigate('/login');
  };

  return {
    user,
    loading: isLoading,
    login: loginMutation.mutateAsync,
    register: (name: string, email: string, password: string) => 
      registerMutation.mutateAsync({ name, email, password }),
    logout,
    isLoginLoading: loginMutation.isPending,
    isRegisterLoading: registerMutation.isPending,
  };
};