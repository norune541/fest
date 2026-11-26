import { ConflictException, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

import { UserDao } from '../../user/user.dao.js';
import type { RegisterDto } from '@fest/shared';

@Injectable()
export class RegisterUseCase {
  constructor(
    private readonly userDao: UserDao,
    private readonly jwt: JwtService,
  ) {}

  async execute(input: RegisterDto) {
    const email = input.email.toLowerCase();
    if (await this.userDao.findUserByEmail(email)) {
      throw new ConflictException('An account with this email already exists');
    }

    const user = await this.userDao.createUser({
      email,
      passwordHash: await bcrypt.hash(input.password, 12),
      firstName: input.firstName,
      lastName: input.lastName,
    });
    const accessToken = await this.jwt.signAsync({
      sub: user.id,
      email: user.email,
    });

    return {
      accessToken,
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
    };
  }
}
