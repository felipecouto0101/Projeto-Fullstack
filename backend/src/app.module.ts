import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { AuthController } from './presentation/controllers/auth.controller';
import { FeedbackController } from './presentation/controllers/feedback.controller';
import { AuthUseCase } from './application/use-cases/auth.use-case';
import { FeedbackUseCase } from './application/use-cases/feedback.use-case';
import { PrismaService } from './infrastructure/database/prisma.service';
import { UserRepositoryImpl } from './infrastructure/database/user.repository.impl';
import { FeedbackRepositoryImpl } from './infrastructure/database/feedback.repository.impl';
import { JwtStrategy } from './infrastructure/auth/jwt.strategy';

@Module({
  imports: [
    PassportModule,
    JwtModule.register({
      secret: 'your-secret-key',
      signOptions: { expiresIn: '24h' },
    }),
  ],
  controllers: [AuthController, FeedbackController],
  providers: [
    AuthUseCase,
    FeedbackUseCase,
    PrismaService,
    JwtStrategy,
    {
      provide: 'UserRepository',
      useClass: UserRepositoryImpl,
    },
    {
      provide: 'FeedbackRepository',
      useClass: FeedbackRepositoryImpl,
    },
  ],
})
export class AppModule {}