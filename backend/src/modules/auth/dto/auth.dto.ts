import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class RegisterRequestDto {
  @ApiProperty({
    example: 'student@example.com',
    maxLength: 254,
    format: 'email',
  })
  email!: string;

  @ApiProperty({
    example: 'strong-password',
    minLength: 8,
    maxLength: 72,
    format: 'password',
  })
  password!: string;

  @ApiPropertyOptional({ example: 'Алия', maxLength: 80 })
  firstName?: string;

  @ApiPropertyOptional({ example: 'Садыкова', maxLength: 80 })
  lastName?: string;
}

export class LoginRequestDto {
  @ApiProperty({
    example: 'student@example.com',
    maxLength: 254,
    format: 'email',
  })
  email!: string;

  @ApiProperty({
    example: 'strong-password',
    minLength: 1,
    maxLength: 72,
    format: 'password',
  })
  password!: string;
}

export class AuthUserResponseDto {
  @ApiProperty({ example: 'clx1234567890' })
  id!: string;

  @ApiProperty({ example: 'student@example.com', format: 'email' })
  email!: string;

  @ApiProperty({ type: String, example: 'Алия', nullable: true })
  firstName!: string | null;

  @ApiProperty({ type: String, example: 'Садыкова', nullable: true })
  lastName!: string | null;

  @ApiProperty({ example: '2026-11-26T10:00:00.000Z', format: 'date-time' })
  createdAt!: Date;

  @ApiProperty({ example: '2026-11-26T10:00:00.000Z', format: 'date-time' })
  updatedAt!: Date;
}

export class AuthResponseDto {
  @ApiProperty({ example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9…' })
  accessToken!: string;

  @ApiProperty({ type: AuthUserResponseDto })
  user!: AuthUserResponseDto;
}

export class CurrentUserResponseDto {
  @ApiProperty({ example: 'clx1234567890' })
  userId!: string;

  @ApiProperty({ example: 'student@example.com', format: 'email' })
  email!: string;
}
