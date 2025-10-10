import { Injectable, Inject } from '@nestjs/common';
import { FeedbackRepository } from '../../domain/repositories/feedback.repository';
import { CreateFeedbackDto, CreateCommentDto } from '../dtos/feedback.dto';

@Injectable()
export class FeedbackUseCase {
  constructor(
    @Inject('FeedbackRepository') private readonly feedbackRepository: FeedbackRepository,
  ) {}

  async create(createFeedbackDto: CreateFeedbackDto, userId: string) {
    return this.feedbackRepository.create(createFeedbackDto.content, userId);
  }

  async findAll() {
    return this.feedbackRepository.findAll();
  }

  async addComment(feedbackId: string, createCommentDto: CreateCommentDto, userRole: string, userId: string) {
    return this.feedbackRepository.addComment(feedbackId, createCommentDto.content, userRole, userId);
  }

  async deleteComment(commentId: string) {
    return this.feedbackRepository.deleteComment(commentId);
  }

  async pinComment(commentId: string, isPinned: boolean) {
    return this.feedbackRepository.pinComment(commentId, isPinned);
  }

  async deleteFeedback(feedbackId: string) {
    return this.feedbackRepository.deleteFeedback(feedbackId);
  }

  async pinFeedback(feedbackId: string, isPinned: boolean) {
    return this.feedbackRepository.pinFeedback(feedbackId, isPinned);
  }

  async search(query?: string, filter?: string, startDate?: string, endDate?: string, page?: number, limit?: number) {
    return this.feedbackRepository.search(query || '', filter || '', startDate, endDate, page, limit);
  }

  async getStats(userId: string) {
    return this.feedbackRepository.getStats(userId);
  }
}