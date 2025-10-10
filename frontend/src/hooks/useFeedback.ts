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

  return {
    feedbacks,
    isLoading,
    createFeedback: createMutation.mutateAsync,
    isCreating: createMutation.isPending,
    addComment: commentMutation.mutateAsync,
    isCommenting: commentMutation.isPending,
  };
};