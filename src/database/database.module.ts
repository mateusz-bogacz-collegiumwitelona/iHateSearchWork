import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { User, UserSchema } from '../user/schemas/user.schema.js';
import {
  JobOffer,
  JobOfferSchema,
} from '../job-offer/schema/job-offer.schema.js';
import { SeederService } from './seeder.service.js';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: User.name, schema: UserSchema },
      { name: JobOffer.name, schema: JobOfferSchema },
    ]),
  ],
  providers: [SeederService],
})
export class DatabaseModule {}
