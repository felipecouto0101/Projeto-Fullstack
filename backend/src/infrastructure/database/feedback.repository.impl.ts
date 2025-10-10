import { Injectable } from '@nestjs/common';
import { FeedbackRepository } from '../../domain/repositories/feedback.repository';
import { Feedback } from '../../domain/entities/feedback.entity';
import { PrismaService } from './prisma.service';

@Injectable()
export class FeedbackRepositoryImpl implements FeedbackRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(content: string, userId: string): Promise<Feedback> {
    const feedback = await this.prisma.feedback.create({ data: { content, userId } });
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

  async addComment(feedbackId: string, content: string, authorRole: string, userId: string): Promise<any> {
    return this.prisma.comment.create({
      data: { feedbackId, content, authorRole, userId }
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

  async search(query: string, filter: string, startDate?: string, endDate?: string, page: number = 1, limit: number = 10): Promise<{ feedbacks: Feedback[]; total: number; totalPages: number }> {
    const whereClause: any = {};
    
    if (query) {
      whereClause.content = {
        contains: query
      };
    }
    
    if (filter === 'pinned') {
      whereClause.isPinned = true;
    } else if (filter === 'recent') {
     
      whereClause.createdAt = {
        gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
      };
    }
    
    
    if (startDate || endDate) {
      whereClause.createdAt = whereClause.createdAt || {};
      if (startDate) {
        
        const startDateTime = new Date(startDate + 'T00:00:00');
        whereClause.createdAt.gte = startDateTime;
      }
      if (endDate) {
        
        const endDateTime = new Date(endDate + 'T23:59:59.999');
        whereClause.createdAt.lte = endDateTime;
      }
    }

    const skip = (page - 1) * limit;
    
    const [feedbacks, total] = await Promise.all([
      this.prisma.feedback.findMany({
        where: whereClause,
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
        ],
        skip,
        take: limit
      }),
      this.prisma.feedback.count({ where: whereClause })
    ]);
    
    const totalPages = Math.ceil(total / limit);
    
    return {
      feedbacks: feedbacks.map(f => ({
        ...new Feedback(f.id, f.content, f.createdAt),
        isPinned: f.isPinned,
        comments: f.comments
      })),
      total,
      totalPages
    };
  }

  async getStats(userId: string): Promise<{ totalFeedbacks: number; totalComments: number }> {
    const [totalFeedbacks, totalComments] = await Promise.all([
      this.prisma.feedback.count({ where: { userId } }),
      this.prisma.comment.count({ where: { userId } })
    ]);
    
    return { totalFeedbacks, totalComments };
  }
}