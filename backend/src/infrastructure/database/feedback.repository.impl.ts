import { Injectable } from '@nestjs/common';
import { FeedbackRepository } from '../../domain/repositories/feedback.repository';
import { Feedback } from '../../domain/entities/feedback.entity';
import { PrismaService } from './prisma.service';

@Injectable()
export class FeedbackRepositoryImpl implements FeedbackRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(content: string): Promise<Feedback> {
    const feedback = await this.prisma.feedback.create({ data: { content } });
    return new Feedback(feedback.id, feedback.content, feedback.createdAt);
  }

  async findAll(): Promise<Feedback[]> {
    const feedbacks = await this.prisma.feedback.findMany({
      include: {
        comments: {
          orderBy: [
            { isPinned: 'desc' },
            { createdAt: 'desc' }
          ]
        }
      },
      orderBy: [
        { isPinned: 'desc' },
        { createdAt: 'desc' }
      ]
    });
    return feedbacks.map(f => ({
      ...new Feedback(f.id, f.content, f.createdAt),
      isPinned: f.isPinned,
      comments: f.comments
    }));
  }

  async addComment(feedbackId: string, content: string, authorRole: string): Promise<any> {
    return this.prisma.comment.create({
      data: { feedbackId, content, authorRole }
    });
  }

  async deleteComment(commentId: string): Promise<void> {
    await this.prisma.comment.delete({ where: { id: commentId } });
  }

  async pinComment(commentId: string, isPinned: boolean): Promise<any> {
    return this.prisma.comment.update({
      where: { id: commentId },
      data: { isPinned }
    });
  }

  async deleteFeedback(feedbackId: string): Promise<void> {
    await this.prisma.feedback.delete({ where: { id: feedbackId } });
  }

  async pinFeedback(feedbackId: string, isPinned: boolean): Promise<any> {
    return this.prisma.feedback.update({
      where: { id: feedbackId },
      data: { isPinned }
    });
  }
}