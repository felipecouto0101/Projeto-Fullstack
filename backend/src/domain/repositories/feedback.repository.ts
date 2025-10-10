import { Feedback } from '../entities/feedback.entity';

export interface FeedbackRepository {
  create(content: string, userId: string): Promise<Feedback>;
  findAll(): Promise<Feedback[]>;
  search(query: string, filter: string, startDate?: string, endDate?: string, page?: number, limit?: number): Promise<{ feedbacks: Feedback[]; total: number; totalPages: number }>;
  addComment(feedbackId: string, content: string, authorRole: string, userId: string): Promise<any>;
  deleteComment(commentId: string): Promise<void>;
  pinComment(commentId: string, isPinned: boolean): Promise<any>;
  deleteFeedback(feedbackId: string): Promise<void>;
  pinFeedback(feedbackId: string, isPinned: boolean): Promise<any>;
  getStats(userId: string): Promise<{ totalFeedbacks: number; totalComments: number }>;
}