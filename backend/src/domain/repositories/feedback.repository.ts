import { Feedback } from '../entities/feedback.entity';

export interface FeedbackRepository {
  create(content: string): Promise<Feedback>;
  findAll(): Promise<Feedback[]>;
  addComment(feedbackId: string, content: string): Promise<any>;
}