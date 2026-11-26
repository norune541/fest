import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

import type { LoginDto } from '@fest/shared';
import { UserDao } from '../../user/user.dao.js';

@Injectable()
export class LoginUseCase {
  constructor(
    private readonly userDao: UserDao,
    private readonly jwt: JwtService,
  ) {}

  async execute(input: LoginDto) {
    const user = await this.userDao.findUserByEmail(input.email.toLowerCase());
    if (!user || !(await bcrypt.compare(input.password, user.passwordHash))) {
      throw new UnauthorizedException('Invalid email or password');
    }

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
