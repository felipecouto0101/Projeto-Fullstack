import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login, isLoginLoading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    
    if (!email.includes('@') || !email.includes('.')) {
      setError('📧 Email deve ter um formato válido (exemplo@email.com)');
      return;
    }
    
    if (password.length < 6) {
      setError('🔒 Senha deve ter pelo menos 6 caracteres');
      return;
    }
    
    try {
      await login({ email, password });
      navigate('/dashboard');
    } catch (err: any) {
      const errorData = err.response?.data;
      
      if (err.response?.status === 401) {
        setError('🚫 Email ou senha incorretos. Verifique suas credenciais');
      } else if (err.response?.status === 404) {
        setError('👤 Usuário não encontrado. Verifique o email digitado');
      } else if (errorData?.message?.includes('email')) {
        setError('📧 Email inválido ou não cadastrado');
      } else if (errorData?.message?.includes('password')) {
        setError('🔒 Senha incorreta. Tente novamente');
      } else if (err.code === 'NETWORK_ERROR' || !err.response) {
        setError('🌐 Erro de conexão. Verifique se o servidor está rodando');
      } else {
        setError('⚠️ Erro inesperado ao fazer login. Tente novamente');
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl text-center">Login</CardTitle>
          <CardDescription className="text-center">
            Entre na sua conta
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Input
                type="password"
                placeholder="Senha"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {error && (
              <div className="text-destructive text-sm text-center">{error}</div>
            )}

            <Button type="submit" className="w-full" disabled={isLoginLoading}>
              {isLoginLoading ? 'Entrando...' : 'Entrar'}
            </Button>

            <div className="text-center text-sm">
              <Link to="/register" className="text-primary hover:underline">
                Não tem conta? Cadastre-se
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};