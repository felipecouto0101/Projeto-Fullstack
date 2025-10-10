import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, MessageCircle, Trash2, Pin, PinOff, Search, Filter, Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import { useFeedback } from '../hooks/useFeedback';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export const Feedback = () => {
  const [content, setContent] = useState('');
  const [error, setError] = useState('');
  const [commentingId, setCommentingId] = useState<string | null>(null);
  const [commentContent, setCommentContent] = useState('');
  const [commentError, setCommentError] = useState('');
  const [showCommentsId, setShowCommentsId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [showDateFilter, setShowDateFilter] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const { feedbacks, total, totalPages, isLoading, createFeedback, isCreating, addComment, isCommenting, deleteComment, pinComment, deleteFeedback, pinFeedback } = useFeedback(
    searchQuery, 
    activeFilter, 
    startDate, 
    endDate,
    currentPage,
    itemsPerPage
  );
  const { user } = useAuth();
  const isModerator = user?.role === 'moderator';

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

  const handleComment = async (feedbackId: string) => {
    setCommentError('');

    if (!commentContent.trim()) {
      setCommentError('💬 Comentário não pode estar vazio');
      return;
    }

    if (commentContent.length > 300) {
      setCommentError('📏 Comentário deve ter no máximo 300 caracteres');
      return;
    }

    try {
      await addComment({ feedbackId, content: commentContent.trim() });
      setCommentContent('');
      setCommentingId(null);
    } catch (err: any) {
      setCommentError('❌ Erro ao enviar comentário. Tente novamente');
    }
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
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <h2 className="text-2xl font-semibold">Feedbacks da Comunidade</h2>
            
            {/* Busca e Filtros */}
            <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
              <div className="relative">
                <Search className="absolute left-3 top-2.5 text-gray-400 w-4 h-4 pointer-events-none" />
                <Input
                  type="text"
                  placeholder="Buscar feedbacks..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 w-full sm:w-64"
                />
              </div>
              
              <div className="flex gap-2 flex-wrap">
                <Button
                  variant={activeFilter === '' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => {
                    setActiveFilter('');
                    setShowDateFilter(false);
                    setCurrentPage(1);
                  }}
                >
                  Todos
                </Button>
                <Button
                  variant={activeFilter === 'pinned' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => {
                    setActiveFilter('pinned');
                    setShowDateFilter(false);
                    setCurrentPage(1);
                  }}
                >
                  <Pin className="w-4 h-4 mr-1" />
                  Fixados
                </Button>
                <Button
                  variant={activeFilter === 'recent' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => {
                    setActiveFilter('recent');
                    setShowDateFilter(false);
                    setCurrentPage(1);
                  }}
                >
                  Recentes
                </Button>
                <Button
                  variant={showDateFilter ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => {
                    setShowDateFilter(!showDateFilter);
                    if (!showDateFilter) {
                      setActiveFilter('custom');
                    } else {
                      setActiveFilter('');
                      setStartDate('');
                      setEndDate('');
                    }
                  }}
                >
                  <Calendar className="w-4 h-4 mr-1" />
                  Por Data
                </Button>
              </div>
            </div>
          </div>
          
          {/* Filtro de Data Personalizada */}
          {showDateFilter && (
            <Card className="mb-4">
              <CardContent className="pt-4">
                <div className="flex flex-col sm:flex-row gap-4 items-end">
                  <div className="flex-1">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Data Início
                    </label>
                    <Input
                      type="date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className="w-full"
                    />
                  </div>
                  <div className="flex-1">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Data Fim
                    </label>
                    <Input
                      type="date"
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      className="w-full"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setStartDate('');
                        setEndDate('');
                      }}
                    >
                      Limpar
                    </Button>
                  </div>
                </div>
                {(startDate || endDate) && (
                  <div className="mt-2 text-sm text-gray-600">
                    {startDate && endDate ? (
                      `Mostrando feedbacks de ${new Date(startDate).toLocaleDateString('pt-BR')} até ${new Date(endDate).toLocaleDateString('pt-BR')}`
                    ) : startDate ? (
                      `Mostrando feedbacks a partir de ${new Date(startDate).toLocaleDateString('pt-BR')}`
                    ) : (
                      `Mostrando feedbacks até ${new Date(endDate).toLocaleDateString('pt-BR')}`
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        
          {isLoading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mx-auto"></div>
              <p className="mt-2 text-gray-600">Carregando feedbacks...</p>
            </div>
          ) : feedbacks.length === 0 ? (
            <Card>
              <CardContent className="text-center py-8">
                {searchQuery || activeFilter ? (
                  <div>
                    <p className="text-gray-600 mb-2">Nenhum feedback encontrado</p>
                    <p className="text-sm text-gray-500">
                      {searchQuery && `Busca: "${searchQuery}"`}
                      {searchQuery && activeFilter && ' • '}
                      {activeFilter && `Filtro: ${activeFilter === 'pinned' ? 'Fixados' : 'Recentes'}`}
                    </p>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setSearchQuery('');
                        setActiveFilter('');
                        setStartDate('');
                        setEndDate('');
                        setShowDateFilter(false);
                        setCurrentPage(1);
                      }}
                      className="mt-3"
                    >
                      Limpar filtros
                    </Button>
                  </div>
                ) : (
                  <p className="text-gray-600">Nenhum feedback ainda. Seja o primeiro!</p>
                )}
              </CardContent>
            </Card>
          ) : (
            feedbacks.map((feedback: any) => (
              <Card key={feedback.id} className={feedback.isPinned ? 'border-blue-300 bg-blue-50' : ''}>
                <CardContent className="pt-6">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex-1">
                      {feedback.isPinned && (
                        <div className="bg-blue-100 border border-blue-200 rounded-md p-2 mb-3">
                          <div className="flex items-center gap-2 text-blue-800 text-sm">
                            <Pin className="w-4 h-4" />
                            <span className="font-medium">📌 Esta mensagem foi fixada pelo moderador</span>
                          </div>
                          <p className="text-blue-700 text-xs mt-1">
                            Mensagens fixadas aparecem no topo para destacar informações importantes
                          </p>
                        </div>
                      )}
                      <p className="text-gray-800 mb-3">{feedback.content}</p>
                    </div>
                    {isModerator && (
                      <div className="flex gap-1 ml-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => pinFeedback({ feedbackId: feedback.id, isPinned: !feedback.isPinned })}
                          className="h-8 w-8 p-0 text-blue-600 hover:text-blue-800"
                          title={feedback.isPinned ? 'Desfixar' : 'Fixar'}
                        >
                          {feedback.isPinned ? <PinOff className="w-4 h-4" /> : <Pin className="w-4 h-4" />}
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => deleteFeedback(feedback.id)}
                          className="h-8 w-8 p-0 text-red-600 hover:text-red-800"
                          title="Excluir feedback"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="text-sm text-gray-500">
                      📅 {formatDate(feedback.createdAt)}
                    </div>
                    <div className="space-x-2">
                      {feedback.comments && feedback.comments.length > 0 && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setShowCommentsId(showCommentsId === feedback.id ? null : feedback.id)}
                          className="text-gray-600 hover:text-gray-800"
                        >
                          {showCommentsId === feedback.id ? 'Ocultar' : 'Ver'} comentários ({feedback.comments.length})
                        </Button>
                      )}
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setCommentingId(commentingId === feedback.id ? null : feedback.id)}
                        className="text-indigo-600 hover:text-indigo-800"
                      >
                        <MessageCircle className="w-4 h-4 mr-1" />
                        Comentar
                      </Button>
                    </div>
                  </div>

                  {/* Comentários */}
                  {feedback.comments && feedback.comments.length > 0 && showCommentsId === feedback.id && (
                    <div className="border-t pt-3 mt-3">
                      <h4 className="text-sm font-medium text-gray-700 mb-2">Comentários:</h4>
                      <div className="space-y-2">
                        {feedback.comments.map((comment: any) => (
                          <div key={comment.id} className={`p-2 rounded text-sm ${
                            comment.isPinned ? 'bg-blue-50 border border-blue-200' : 'bg-gray-50'
                          }`}>
                            <div className="flex justify-between items-start">
                              <div className="flex-1">
                                {comment.isPinned && (
                                  <div className="bg-blue-100 border border-blue-200 rounded-md p-2 mb-2">
                                    <div className="flex items-center gap-2 text-blue-800 text-xs">
                                      <Pin className="w-3 h-3" />
                                      <span className="font-medium">📌 Este comentário foi fixado pelo moderador</span>
                                    </div>
                                  </div>
                                )}
                                <div className="flex items-center gap-2 mb-1">
                                  {comment.authorRole === 'moderator' && (
                                    <span className="bg-red-100 text-red-800 text-xs px-2 py-0.5 rounded font-medium">
                                      🛡️ Moderador
                                    </span>
                                  )}
                                </div>
                                <p className="text-gray-700">{comment.content}</p>
                                <div className="text-xs text-gray-500 mt-1">
                                  {formatDate(comment.createdAt)}
                                </div>
                              </div>
                              {isModerator && (
                                <div className="flex gap-1 ml-2">
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => pinComment({ commentId: comment.id, isPinned: !comment.isPinned })}
                                    className="h-6 w-6 p-0 text-blue-600 hover:text-blue-800"
                                  >
                                    {comment.isPinned ? <PinOff className="w-3 h-3" /> : <Pin className="w-3 h-3" />}
                                  </Button>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => deleteComment(comment.id)}
                                    className="h-6 w-6 p-0 text-red-600 hover:text-red-800"
                                  >
                                    <Trash2 className="w-3 h-3" />
                                  </Button>
                                </div>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Formulário de comentário */}
                  {commentingId === feedback.id && (
                    <div className="border-t pt-3 mt-3">
                      <div className="space-y-2">
                        <textarea
                          value={commentContent}
                          onChange={(e) => setCommentContent(e.target.value)}
                          placeholder="Escreva seu comentário..."
                          className="w-full p-2 border rounded-md resize-none h-20 text-sm"
                          maxLength={300}
                        />
                        <div className="flex items-center justify-between">
                          <div className="text-xs text-gray-500">
                            {commentContent.length}/300 caracteres
                          </div>
                          <div className="space-x-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => {
                                setCommentingId(null);
                                setCommentContent('');
                                setCommentError('');
                              }}
                            >
                              Cancelar
                            </Button>
                            <Button
                              size="sm"
                              onClick={() => handleComment(feedback.id)}
                              disabled={isCommenting}
                            >
                              {isCommenting ? 'Enviando...' : 'Comentar'}
                            </Button>
                          </div>
                        </div>
                        {commentError && (
                          <div className="text-red-600 text-xs">{commentError}</div>
                        )}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))
          )}
          
          {/* Paginação */}
          {feedbacks.length > 0 && (
            <Card className="mt-6">
              <CardContent className="pt-4">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-600">Itens por página:</span>
                    <select
                      value={itemsPerPage}
                      onChange={(e) => {
                        setItemsPerPage(Number(e.target.value));
                        setCurrentPage(1);
                      }}
                      className="border rounded px-2 py-1 text-sm"
                    >
                      <option value={10}>10</option>
                      <option value={20}>20</option>
                      <option value={50}>50</option>
                    </select>
                  </div>
                  
                  <div className="text-sm text-gray-600">
                    Mostrando {((currentPage - 1) * itemsPerPage) + 1} a {Math.min(currentPage * itemsPerPage, total)} de {total} feedbacks
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage(currentPage - 1)}
                      disabled={currentPage === 1}
                    >
                      <ChevronLeft className="w-4 h-4" />
                      Anterior
                    </Button>
                    
                    <div className="flex items-center gap-1">
                      {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                        let pageNum;
                        if (totalPages <= 5) {
                          pageNum = i + 1;
                        } else if (currentPage <= 3) {
                          pageNum = i + 1;
                        } else if (currentPage >= totalPages - 2) {
                          pageNum = totalPages - 4 + i;
                        } else {
                          pageNum = currentPage - 2 + i;
                        }
                        
                        return (
                          <Button
                            key={pageNum}
                            variant={currentPage === pageNum ? 'default' : 'outline'}
                            size="sm"
                            onClick={() => setCurrentPage(pageNum)}
                            className="w-8 h-8 p-0"
                          >
                            {pageNum}
                          </Button>
                        );
                      })}
                    </div>
                    
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage(currentPage + 1)}
                      disabled={currentPage === totalPages}
                    >
                      Próxima
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};