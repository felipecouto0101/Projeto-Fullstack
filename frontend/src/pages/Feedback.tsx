import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useFeedback } from '../hooks/useFeedback';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export const Feedback = () => {
  const [content, setContent] = useState('');
  const [error, setError] = useState('');
  const { feedbacks, isLoading, createFeedback, isCreating } = useFeedback();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!content.trim()) {
      setError('📝 Feedback não pode estar vazio');
      return;
    }

    if (content.length > 500) {
      setError('📏 Feedback deve ter no máximo 500 caracteres');
      return;
    }

    try {
      await createFeedback(content.trim());
      setContent('');
    } catch (err: any) {
      setError('❌ Erro ao enviar feedback. Tente novamente');
    }
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleString('pt-BR');
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <Link to="/dashboard" className="inline-flex items-center text-indigo-600 hover:text-indigo-800 mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar ao Dashboard
          </Link>
          <h1 className="text-3xl font-bold mb-2">Mural de Feedback</h1>
          <p className="text-gray-600">Compartilhe sua opinião de forma anônima</p>
        </div>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Novo Feedback</CardTitle>
            <CardDescription>
              Sua mensagem será postada anonimamente
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Escreva seu feedback aqui..."
                  className="w-full p-3 border rounded-md resize-none h-32"
                  maxLength={500}
                />
                <div className="text-sm text-gray-500 mt-1">
                  {content.length}/500 caracteres
                </div>
              </div>

              {error && (
                <div className="text-red-600 text-sm">{error}</div>
              )}

              <Button type="submit" disabled={isCreating}>
                {isCreating ? 'Enviando...' : 'Enviar Feedback'}
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">Feedbacks da Comunidade</h2>
          
          {isLoading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mx-auto"></div>
              <p className="mt-2 text-gray-600">Carregando feedbacks...</p>
            </div>
          ) : feedbacks.length === 0 ? (
            <Card>
              <CardContent className="text-center py-8">
                <p className="text-gray-600">Nenhum feedback ainda. Seja o primeiro!</p>
              </CardContent>
            </Card>
          ) : (
            feedbacks.map((feedback: any) => (
              <Card key={feedback.id}>
                <CardContent className="pt-6">
                  <p className="text-gray-800 mb-3">{feedback.content}</p>
                  <div className="text-sm text-gray-500">
                    📅 {formatDate(feedback.createdAt)}
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
};