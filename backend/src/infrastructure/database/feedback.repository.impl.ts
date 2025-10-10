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
          orderBy: { createdAt: 'desc' }
        }
      },
      orderBy: { createdAt: 'desc' }
    });
    return feedbacks.map(f => ({
      ...new Feedback(f.id, f.content, f.createdAt),
      comments: f.comments
    }));
  }

  async addComment(feedbackId: string, content: string): Promise<any> {
    return this.prisma.comment.create({
      data: { feedbackId, content }
    });
  }
}