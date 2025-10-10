import { useAuth } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { feedbackService } from '../services/api';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export const Dashboard = () => {
  const { user, logout } = useAuth();
  
  const { data: stats } = useQuery({
    queryKey: ['stats', user?.id],
    queryFn: async () => {
      const response = await feedbackService.getStats();
      return response.data;
    },
    enabled: !!user,
  });

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <Button onClick={logout} variant="outline">
            Sair
          </Button>
        </div>
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>Bem-vindo!</CardTitle>
              <CardDescription>
                Você está logado no sistema
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                <strong>Nome:</strong> {user?.name}
              </p>
              <p className="text-sm text-muted-foreground">
                <strong>Email:</strong> {user?.email}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Métricas</CardTitle>
              <CardDescription>
                Suas contribuições na plataforma
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div>
                  <p className="text-2xl font-bold">{stats?.totalFeedbacks || 0}</p>
                  <p className="text-sm text-muted-foreground">📝 Seus feedbacks</p>
                </div>
                <div>
                  <p className="text-2xl font-bold">{stats?.totalComments || 0}</p>
                  <p className="text-sm text-muted-foreground">💬 Seus comentários</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Mural de Feedback</CardTitle>
              <CardDescription>
                Compartilhe sua opinião
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link to="/feedback">
                <Button variant="secondary" className="w-full">
                  Acessar Mural
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};