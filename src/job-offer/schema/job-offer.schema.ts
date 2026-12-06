import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { callModuleBootstrapHook } from '@nestjs/core/hooks/index';

export enum JobOfferStatus {
  TO_SEND = 'TO_SEND',
  SENT = 'SENT',
  ANSWERED = 'ANSWERED',
  NOT_ANSWERED = 'NOT_ANSWERED',
}

@Schema({ _id: false })
export class StatusHistoryItem {
  @Prop({ type: String, enum: JobOfferStatus, required: true })
  status: JobOfferStatus;

  @Prop({ type: Date, default: Date.now })
  changedAt: Date;
}

@Schema({ collection: 'job_offers', timestamps: true })
export class JobOffer {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true, index: true })
  userId: Types.ObjectId;

  @Prop({ required: true, trim: true })
  title: string;

  @Prop({ required: true, trim: true })
  position: string;

  @Prop({ type: [String], default: [] })
  technologies: string[];

  @Prop({ required: true, trim: true })
  company: string;

  @Prop({
    type: String,
    enum: JobOfferStatus,
    default: JobOfferStatus.TO_SEND,
    required: true,
  })
  status: JobOfferStatus;

  @Prop({ type: Boolean, default: true }) // i'm optimistic af
  hasFuture: boolean;

  @Prop({ type: [StatusHistoryItem], default: [] })
  statusHistory: StatusHistoryItem[];

  @Prop({ type: Date, default: null })
  deletedAt: Date | null;
}

export type JobOfferDocument = HydratedDocument<JobOffer>;
export const JobOfferSchema = SchemaFactory.createForClass(JobOffer);

JobOfferSchema.index({ userId: 1, deletedAt: 1, status: 1, createdAt: -1 });
JobOfferSchema.index({ userId: 1, technologies: 1 });
