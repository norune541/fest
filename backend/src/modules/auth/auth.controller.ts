import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiBody,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import type { Request } from 'express';

import {
  loginSchema,
  registerSchema,
  type LoginDto,
  type RegisterDto,
} from '@fest/shared';

import { LoginUseCase } from './use-cases/login.js';
import { RegisterUseCase } from './use-cases/register.js';
import { JwtAuthGuard } from './jwt-auth.guard.js';
import {
  AuthResponseDto,
  CurrentUserResponseDto,
  LoginRequestDto,
  RegisterRequestDto,
} from './dto/auth.dto.js';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(
    private readonly registerUseCase: RegisterUseCase,
    private readonly loginUseCase: LoginUseCase,
  ) {}

  @Post('register')
  @ApiBody({ type: RegisterRequestDto })
  @ApiCreatedResponse({ type: AuthResponseDto, description: 'Account created successfully' })
  @ApiBadRequestResponse({ description: 'Request body failed validation' })
  @ApiConflictResponse({ description: 'An account with this email already exists' })
  register(@Body({ schema: registerSchema }) body: RegisterDto) {
    return this.registerUseCase.execute(body);
  }

  @Post('login')
  @ApiBody({ type: LoginRequestDto })
  @ApiCreatedResponse({ type: AuthResponseDto, description: 'Login successful' })
  @ApiBadRequestResponse({ description: 'Request body failed validation' })
  @ApiUnauthorizedResponse({ description: 'Invalid email or password' })
  login(@Body({ schema: loginSchema }) body: LoginDto) {
    return this.loginUseCase.execute(body);
  }

  @Get('me')
  @ApiBearerAuth()
  @ApiOkResponse({ type: CurrentUserResponseDto, description: 'Authenticated user' })
  @ApiUnauthorizedResponse({ description: 'Missing or invalid bearer token' })
  @UseGuards(JwtAuthGuard)
  me(@Req() request: Request) {
    return request.user;
  }
}
