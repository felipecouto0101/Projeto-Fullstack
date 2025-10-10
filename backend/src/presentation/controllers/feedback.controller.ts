import { Controller, Post, Get, Body, UseGuards, Param, Delete, Patch, Request } from '@nestjs/common';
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
  async addComment(@Param('id') feedbackId: string, @Body() createCommentDto: CreateCommentDto, @Request() req) {
    return this.feedbackUseCase.addComment(feedbackId, createCommentDto, req.user.role);
  }

  @Delete('comments/:commentId')
  async deleteComment(@Param('commentId') commentId: string, @Request() req) {
    if (req.user.role !== 'moderator') {
      throw new Error('Apenas moderadores podem excluir comentários');
    }
    return this.feedbackUseCase.deleteComment(commentId);
  }

  @Patch('comments/:commentId/pin')
  async pinComment(@Param('commentId') commentId: string, @Body() body: { isPinned: boolean }, @Request() req) {
    if (req.user.role !== 'moderator') {
      throw new Error('Apenas moderadores podem fixar comentários');
    }
    return this.feedbackUseCase.pinComment(commentId, body.isPinned);
  }

  @Delete(':id')
  async deleteFeedback(@Param('id') feedbackId: string, @Request() req) {
    if (req.user.role !== 'moderator') {
      throw new Error('Apenas moderadores podem excluir feedbacks');
    }
    return this.feedbackUseCase.deleteFeedback(feedbackId);
  }

  @Patch(':id/pin')
  async pinFeedback(@Param('id') feedbackId: string, @Body() body: { isPinned: boolean }, @Request() req) {
    if (req.user.role !== 'moderator') {
      throw new Error('Apenas moderadores podem fixar feedbacks');
    }
    return this.feedbackUseCase.pinFeedback(feedbackId, body.isPinned);
  }
}