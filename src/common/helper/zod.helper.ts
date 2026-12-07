import { z } from 'zod';
import { ApiProperty } from '@nestjs/swagger';

export interface ZodDtoClass<TSchema extends z.ZodObject<any>> {
  new (): z.infer<TSchema>;
  schema: TSchema;
}

export function createZodDto<TSchema extends z.ZodObject<any>>(
  schema: TSchema,
): ZodDtoClass<TSchema> {
  const jsonSchema = z.toJSONSchema(schema) as {
    properties?: Record<string, any>;
    required?: string[];
  };

  class GeneratedDto {
    static schema = schema;
  }

  const properties = jsonSchema.properties ?? {};
  const requiredSet = new Set(jsonSchema.required ?? []);

  for (const [key, propSchema] of Object.entries(properties)) {
    ApiProperty({
      type: propSchema.type,
      example: propSchema.examples?.[0] ?? propSchema.example,
      required: requiredSet.has(key),
      description: propSchema.description,
      enum: propSchema.enum,
    })(GeneratedDto.prototype, key);
  }

  return GeneratedDto as unknown as ZodDtoClass<TSchema>;
}
