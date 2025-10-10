import { Controller, Post, Get, Body, UseGuards, Param } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { FeedbackUseCase } from '../../application/use-cases/feedback.use-case';
import { CreateFeedbackDto, CreateCommentDto } from '../../application/dtos/feedback.dto';

@Controller('feedback')
@UseGuards(AuthGuard('jwt'))
export class FeedbackController {
  constructor(private readonly feedbackUseCase: FeedbackUseCase) {}

  @Post()
  async create(@Body() createFeedbackDto: CreateFeedbackDto) {
    return this.feedbackUseCase.create(createFeedbackDto);
  }

  @Get()
  async findAll() {
    return this.feedbackUseCase.findAll();
  }

  @Post(':id/comments')
  async addComment(@Param('id') feedbackId: string, @Body() createCommentDto: CreateCommentDto) {
    return this.feedbackUseCase.addComment(feedbackId, createCommentDto);
  }
}