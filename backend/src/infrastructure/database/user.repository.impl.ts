import { Injectable } from '@nestjs/common';
import { UserRepository } from '../../domain/repositories/user.repository';
import { User } from '../../domain/entities/user.entity';
import { PrismaService } from './prisma.service';

@Injectable()
export class UserRepositoryImpl implements UserRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findByEmail(email: string): Promise<User | null> {
    if (!email) {
      return null;
    }
    const user = await this.prisma.user.findUnique({ where: { email } });
    return user ? new User(user.id, user.email, user.password, user.name, user.role, user.createdAt, user.updatedAt) : null;
  }

  async findById(id: string): Promise<User | null> {
    const user = await this.prisma.user.findUnique({ where: { id } });
    return user ? new User(user.id, user.email, user.password, user.name, user.role, user.createdAt, user.updatedAt) : null;
  }

  async create(userData: { email: string; password: string; name: string; role: string }): Promise<User> {
    const user = await this.prisma.user.create({ data: userData });
    return new User(user.id, user.email, user.password, user.name, user.role, user.createdAt, user.updatedAt);
  }
}