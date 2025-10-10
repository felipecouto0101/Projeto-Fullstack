import { Controller, Post, Get, Body, UseGuards, Param, Delete, Patch, Request, Query } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { FeedbackUseCase } from '../../application/use-cases/feedback.use-case';
import { CreateFeedbackDto, CreateCommentDto } from '../../application/dtos/feedback.dto';

@Controller('feedback')
@UseGuards(AuthGuard('jwt'))
export class FeedbackController {
  constructor(private readonly feedbackUseCase: FeedbackUseCase) {}

  @Post()
  async create(@Body() createFeedbackDto: CreateFeedbackDto, @Request() req) {
    if (!req.user || !req.user.id) {
      throw new Error('Usuário não autenticado');
    }
    return this.feedbackUseCase.create(createFeedbackDto, req.user.id);
  }

  @Get()
  async findAll(
    @Query('search') search?: string, 
    @Query('filter') filter?: string,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
    @Query('page') page?: string,
    @Query('limit') limit?: string
  ) {
    const pageNum = page ? parseInt(page) : 1;
    const limitNum = limit ? parseInt(limit) : 10;
    
    if (search || filter || startDate || endDate || page || limit) {
      return this.feedbackUseCase.search(search, filter, startDate, endDate, pageNum, limitNum);
    }
    return this.feedbackUseCase.findAll();
  }

  @Post(':id/comments')
  async addComment(@Param('id') feedbackId: string, @Body() createCommentDto: CreateCommentDto, @Request() req) {
    if (!req.user || !req.user.id) {
      throw new Error('Usuário não autenticado');
    }
    return this.feedbackUseCase.addComment(feedbackId, createCommentDto, req.user.role, req.user.id);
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

  @Get('stats')
  async getStats(@Request() req) {
    if (!req.user || !req.user.id) {
      throw new Error('Usuário não autenticado');
    }
    return this.feedbackUseCase.getStats(req.user.id);
  }
}