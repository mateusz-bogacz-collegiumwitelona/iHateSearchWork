import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UserRepository } from '../user/user.repository.js';
import { PasswordHasher, TokenService } from '@nestjs/authentication';
import {
  SignInRequest,
  SignInResponse,
  TokenPairResponse,
} from './auth.dto.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly _userRepo: UserRepository,
    private readonly _hasher: PasswordHasher,
    private readonly _tokenService: TokenService,
  ) {}

  async login(request: SignInRequest): Promise<SignInResponse> {
    const credentials = await this._userRepo.findCredentials(request.login);
    if (!credentials)
      throw new UnauthorizedException('Invalid login or password');

    const isPasswordValid = await this._hasher.verify(
      request.password,
      credentials.passwordHash,
    );

    if (!isPasswordValid)
      throw new UnauthorizedException('Invalid login or password');

    const accessToken = await this._tokenService.issue(credentials.user.id, {
      method: 'password',
      claims: { amr: ['pwd'] },
    });

    return {
      accessToken: accessToken.accessToken,
      refreshToken: accessToken.refreshToken,
      user: credentials.user,
    };
  }

  async refresh(refreshToken: string): Promise<TokenPairResponse> {
    const token = await this._tokenService.refresh(refreshToken);
    if (!token) throw new UnauthorizedException('Invalid refresh token');

    return {
      accessToken: token.accessToken,
      refreshToken: token.refreshToken,
    };
  }

  async logout(refreshToken: string): Promise<void> {
    await this._tokenService.revoke(refreshToken);
  }
}
