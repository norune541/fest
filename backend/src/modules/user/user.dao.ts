import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service.js';
import type { CreateUser } from './dto/create-user.dto.js';

@Injectable()
export class UserDao {
  constructor(private readonly prisma: PrismaService) {}

  createUser(input: CreateUser) {
    return this.prisma.user.create({ data: input });
  }

  findUserByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: { email },
    });
  }

  findUserById(id: string) {
    return this.prisma.user.findUnique({ where: { id } });
  }
}
