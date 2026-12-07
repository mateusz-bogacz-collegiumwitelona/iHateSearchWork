import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  UnauthorizedException,
} from '@nestjs/common';
import { AuthenticationContext, Public } from '@nestjs/authentication';
import { AuthService } from './auth.service.js';
import {
  AuthUserResponse,
  RefreshTokenRequest,
  SignInRequest,
  SignInResponse,
  TokenPairResponse,
} from './auth.dto.js';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiNoContentResponse,
  ApiOkResponse,
  ApiOperation,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { AuthUser } from '../user/user.repository.js';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly _authService: AuthService,
    private readonly _authContext: AuthenticationContext<AuthUser>,
  ) {}

  @Public()
  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Login user',
    description: 'Login user with login or email and password',
  })
  @ApiOkResponse({
    type: SignInResponse,
    description: 'User logged in successfully',
  })
  @ApiUnauthorizedResponse({
    description: 'Invalid login or password',
  })
  @ApiBadRequestResponse({
    description: 'Invalid request body (Zod)',
  })
  async login(@Body() request: SignInRequest): Promise<SignInResponse> {
    return this._authService.login(request);
  }

  @Get('me')
  @HttpCode(HttpStatus.OK)
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Get current user',
    description: 'Get current user from jwt token',
  })
  @ApiOkResponse({
    type: AuthUserResponse,
    description: 'Current user',
  })
  @ApiUnauthorizedResponse({
    description: 'Missing or invalid JWT token',
  })
  async me(): Promise<AuthUserResponse> {
    const user = this._authContext.user;
    if (!user) throw new UnauthorizedException('User not authenticated');
    return {
      id: user.id,
      username: user.username,
      email: user.email,
    };
  }

  @Public()
  @Post('refresh')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Refresh access token',
    description:
      'Issues a new access and refresh token pair using a valid refresh token',
  })
  @ApiOkResponse({
    type: TokenPairResponse,
    description: 'New token pair issued',
  })
  @ApiUnauthorizedResponse({
    description: 'Invalid, expired, or revoked refresh token',
  })
  async refresh(
    @Body() request: RefreshTokenRequest,
  ): Promise<TokenPairResponse> {
    return this._authService.refresh(request.refreshToken);
  }

  @Post('logout')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Logout user',
    description: 'Revokes the provided refresh token',
  })
  @ApiNoContentResponse({
    description: 'User logged out successfully',
  })
  @ApiUnauthorizedResponse({
    description: 'Missing or invalid JWT token',
  })
  @ApiBadRequestResponse({
    description: 'Invalid request body (Zod)',
  })
  async logout(@Body() request: RefreshTokenRequest): Promise<void> {
    await this._authService.logout(request.refreshToken);
  }
}
