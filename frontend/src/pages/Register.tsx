import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { register, isRegisterLoading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    
    if (!name.trim()) {
      setError('❌ Nome é obrigatório');
      return;
    }
    
    if (!email.includes('@') || !email.includes('.')) {
      setError('📧 Email deve ter um formato válido (exemplo@email.com)');
      return;
    }
    
    if (password.length < 6) {
      setError('🔒 Senha deve ter pelo menos 6 caracteres');
      return;
    }
    
    try {
      await register(name, email, password);
      navigate('/dashboard');
    } catch (err: any) {
      console.error('Erro completo:', JSON.stringify(err, null, 2));
      console.error('Resposta:', JSON.stringify(err.response, null, 2));
      console.error('Status:', err.response?.status);
      console.error('Data:', JSON.stringify(err.response?.data, null, 2));
      console.error('Message:', err.response?.data?.message);
      
      const errorData = err.response?.data;
      
      if (err.response?.status === 409) {
        setError('👤 Este email já possui uma conta cadastrada');
      } else if (errorData?.message?.includes('email')) {
        setError('📧 Email inválido ou já está em uso');
      } else if (errorData?.message?.includes('password')) {
        setError('🔒 Senha não atende aos critérios de segurança');
      } else if (errorData?.message?.includes('name')) {
        setError('❌ Nome deve ser preenchido corretamente');
      } else if (err.code === 'NETWORK_ERROR' || !err.response) {
        setError('🌐 Erro de conexão. Verifique se o servidor está rodando');
      } else {
        setError('⚠️ Erro inesperado ao criar conta. Tente novamente');
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl text-center">Cadastro</CardTitle>
          <CardDescription className="text-center">
            Crie sua conta
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Input
                type="text"
                placeholder="Nome"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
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

            <Button type="submit" className="w-full" disabled={isRegisterLoading}>
              {isRegisterLoading ? 'Criando conta...' : 'Cadastrar'}
            </Button>

            <div className="text-center text-sm">
              <Link to="/login" className="text-primary hover:underline">
                Já tem conta? Faça login
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};