import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthController } from './auth.controller.js';
import { User, UserSchema } from '../user/user.schema.js';
import { JwtAuthProvider } from '../common/jwt-auth.provider.js';
import { UserRepository } from '../user/user.repository.js';
import { AuthService } from './auth.service.js';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: User.name, schema: UserSchema }]),
  ],
  controllers: [AuthController],
  providers: [UserRepository, JwtAuthProvider, AuthService],
  exports: [UserRepository],
})
export class AuthModule {}
