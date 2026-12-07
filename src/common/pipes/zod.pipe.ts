import {
  ArgumentMetadata,
  BadRequestException,
  Injectable,
  PipeTransform,
} from '@nestjs/common';
import { z } from 'zod';

@Injectable()
export class ZodPipe implements PipeTransform {
  constructor(private readonly _schema?: z.ZodType) {}

  transform(value: unknown, metadata: ArgumentMetadata) {
    const metatypeSchema = (metadata.metatype as { schema?: z.ZodType })
      ?.schema;
    const schema = this._schema ?? metatypeSchema;

    if (!schema) return value;

    const result = schema.safeParse(value);
    if (!result.success) {
      throw new BadRequestException({
        message: 'Validation failed',
        errors: result.error.flatten().fieldErrors,
      });
    }
    return result.data;
  }
}
