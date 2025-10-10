import { Feedback } from '../entities/feedback.entity';

export interface FeedbackRepository {
  create(content: string): Promise<Feedback>;
  findAll(): Promise<Feedback[]>;
  addComment(feedbackId: string, content: string, authorRole: string): Promise<any>;
  deleteComment(commentId: string): Promise<void>;
  pinComment(commentId: string, isPinned: boolean): Promise<any>;
  deleteFeedback(feedbackId: string): Promise<void>;
  pinFeedback(feedbackId: string, isPinned: boolean): Promise<any>;
}