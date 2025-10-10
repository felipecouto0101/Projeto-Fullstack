import { IsString, MinLength, MaxLength } from 'class-validator';

export class CreateFeedbackDto {
  @IsString()
  @MinLength(1, { message: 'Feedback não pode estar vazio' })
  @MaxLength(500, { message: 'Feedback deve ter no máximo 500 caracteres' })
  content: string;
}

export class CreateCommentDto {
  @IsString()
  @MinLength(1, { message: 'Comentário não pode estar vazio' })
  @MaxLength(300, { message: 'Comentário deve ter no máximo 300 caracteres' })
  content: string;
}