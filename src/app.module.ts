import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AuthService } from './auth/auth.service.js';

@Module({
  imports: [],
  controllers: [AppController],
  providers: [AppService, AuthService],
})
export class AppModule {}
