import {
  IsNotEmpty,
  IsNumber,
  IsString,
  MaxLength,
} from 'class-validator';

export class AppDtoRequest {
  @IsString()
  @IsNotEmpty()
  @MaxLength(20)
  title: string;

  @IsNumber()
  @IsNotEmpty()
  numberA: number;

  @IsNumber()
  @IsNotEmpty()
  numberB: number;
}

export class AppDtoResponse {
  @IsString()
  @IsNotEmpty()
  message: string;

  @IsNumber()
  @IsNotEmpty()
  result: number;
}