import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { feedbackService } from '../services/api';

export const useFeedback = (search?: string, filter?: string, startDate?: string, endDate?: string, page?: number, limit?: number) => {
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['feedbacks', search, filter, startDate, endDate, page, limit],
    queryFn: async () => {
      const response = await feedbackService.getAll(search, filter, startDate, endDate, page, limit);
      return response.data;
    },
  });
  
  const feedbacks = data?.feedbacks || [];
  const total = data?.total || 0;
  const totalPages = data?.totalPages || 0;

  const createMutation = useMutation({
    mutationFn: (content: string) => feedbackService.create(content),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['feedbacks'] });
    },
  });

  const commentMutation = useMutation({
    mutationFn: ({ feedbackId, content }: { feedbackId: string; content: string }) => 
      feedbackService.addComment(feedbackId, content),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['feedbacks'] });
    },
  });

  const deleteCommentMutation = useMutation({
    mutationFn: (commentId: string) => feedbackService.deleteComment(commentId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['feedbacks'] });
    },
  });

  const pinCommentMutation = useMutation({
    mutationFn: ({ commentId, isPinned }: { commentId: string; isPinned: boolean }) => 
      feedbackService.pinComment(commentId, isPinned),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['feedbacks'] });
    },
  });

  const deleteFeedbackMutation = useMutation({
    mutationFn: (feedbackId: string) => feedbackService.deleteFeedback(feedbackId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['feedbacks'] });
    },
  });

  const pinFeedbackMutation = useMutation({
    mutationFn: ({ feedbackId, isPinned }: { feedbackId: string; isPinned: boolean }) => 
      feedbackService.pinFeedback(feedbackId, isPinned),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['feedbacks'] });
    },
  });

  return {
    feedbacks,
    total,
    totalPages,
    isLoading,
    createFeedback: createMutation.mutateAsync,
    isCreating: createMutation.isPending,
    addComment: commentMutation.mutateAsync,
    isCommenting: commentMutation.isPending,
    deleteComment: deleteCommentMutation.mutateAsync,
    pinComment: pinCommentMutation.mutateAsync,
    deleteFeedback: deleteFeedbackMutation.mutateAsync,
    pinFeedback: pinFeedbackMutation.mutateAsync,
  };
};