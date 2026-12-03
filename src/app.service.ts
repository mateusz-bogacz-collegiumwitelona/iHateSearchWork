import { Injectable } from '@nestjs/common';
import { AppDtoRequest, AppDtoResponse } from './app.dto.js';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }

  return(request: AppDtoRequest) : AppDtoResponse {
    return {
      message: `Hello ${request.title}`,
      result: request.numberA + request.numberB
    };
  }
}
