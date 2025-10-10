import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { feedbackService } from '../services/api';

export const useFeedback = () => {
  const queryClient = useQueryClient();

  const { data: feedbacks = [], isLoading } = useQuery({
    queryKey: ['feedbacks'],
    queryFn: async () => {
      const response = await feedbackService.getAll();
      return response.data;
    },
  });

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