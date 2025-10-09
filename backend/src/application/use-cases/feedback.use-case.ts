import { Injectable, Inject } from '@nestjs/common';
import { FeedbackRepository } from '../../domain/repositories/feedback.repository';
import { CreateFeedbackDto } from '../dtos/feedback.dto';

@Injectable()
export class FeedbackUseCase {
  constructor(
    @Inject('FeedbackRepository') private readonly feedbackRepository: FeedbackRepository,
  ) {}

  async create(createFeedbackDto: CreateFeedbackDto) {
    return this.feedbackRepository.create(createFeedbackDto.content);
  }

  async findAll() {
    return this.feedbackRepository.findAll();
  }
}