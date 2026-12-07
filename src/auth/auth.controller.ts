import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
} from '@nestjs/common';
import { Public } from '@nestjs/authentication';
import { AuthService } from './auth.service.js';
import { SignInRequest, SignInResponse } from './auth.dto.js';
import {
  ApiBadRequestResponse,
  ApiOkResponse,
  ApiOperation,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';

@Controller('auth')
export class AuthController {
  constructor(private readonly _authService: AuthService) {}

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
  async login(@Body() request: SignInRequest) : Promise<SignInResponse> {
    return this._authService.login(request);
  }
}
