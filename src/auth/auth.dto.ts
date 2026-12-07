import { z } from 'zod';
import { createZodDto } from '../common/helper/zod.helper.js';
import { ApiProperty } from '@nestjs/swagger';

export const SignInSchema = z.object({
  login: z.string().trim().min(1).meta({ example: 'test' }),
  password: z.string().min(8).meta({ example: 'Test123!' }),
});

export class SignInRequest extends createZodDto(SignInSchema) {}

export const RefreshTokenSchema = z.object({
  refreshToken: z
    .string()
    .trim()
    .min(1)
    .meta({ example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...' }),
});

export class RefreshTokenRequest extends createZodDto(RefreshTokenSchema) {}

export class AuthUserResponse {
  @ApiProperty({ example: '6753a1b2c3d4e5f6a7b8c9d0' })
  id: string;

  @ApiProperty({ example: 'test' })
  username: string;

  @ApiProperty({ example: 'test@test.pl' })
  email: string;
}

export class TokenPairResponse {
  @ApiProperty({ example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...' })
  accessToken: string;

  @ApiProperty({ example: 'rt_...' })
  refreshToken: string;
}

export class SignInResponse extends TokenPairResponse {
  @ApiProperty({ type: AuthUserResponse })
  user: AuthUserResponse;
}
