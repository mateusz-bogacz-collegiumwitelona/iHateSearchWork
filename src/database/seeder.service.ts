import { Injectable, Logger, OnApplicationBootstrap } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User, UserDocument } from '../user/schemas/user.schema.js';
import { Model } from 'mongoose';
import {
  JobOffer,
  JobOfferDocument,
  JobOfferStatus,
} from '../job-offer/schema/job-offer.schema.js';
import { PasswordHasher } from '@nestjs/authentication';

@Injectable()
export class SeederService implements OnApplicationBootstrap {
  private readonly _logger = new Logger(SeederService.name);

  constructor(
    @InjectModel(User.name)
    private readonly _userModel: Model<UserDocument>,

    @InjectModel(JobOffer.name)
    private readonly _jobOfferModel: Model<JobOfferDocument>,

    private readonly _hasher: PasswordHasher,
  ) {}

  async onApplicationBootstrap(): Promise<void> {
    if (process.env.NODE_ENV === 'production') return;

    await this.seed();
  }

  async seed(): Promise<void> {
    const testUsername = 'test';
    const testEmail = 'test@test.pl';
    const testPassword = 'Test123!';

    const existingUser = await this._userModel
      .findOne({ username: testUsername, email: testEmail })
      .exec();

    if (existingUser) {
      this._logger.log(
        `User ${testUsername} already exists. Skipping seeding.`,
      );
      return;
    }

    const user = await this.seedUser(testUsername, testEmail, testPassword);

    const createdCount = await this.seedJobOffers(user);

    this._logger.log(
      `Seeding complete: user "${testUsername}" (password: "${testPassword}") and ${createdCount} job offers have been created.`,
    );
  }

  async seedUser(
    username: string,
    email: string,
    password: string,
  ): Promise<UserDocument> {
    const passwordHahs = await this._hasher.hash(password);
    return await this._userModel.create({
      username: username,
      email: email,
      password: passwordHahs,
    });
  }

  async seedJobOffers(user: UserDocument): Promise<number> {
    const now = new Date();
    const daysAgo = (days: number) =>
      new Date(now.getTime() - days * 24 * 60 * 60 * 1000);

    const sampleOffers: Partial<JobOffer>[] = [
      {
        userId: user._id,
        title: 'Software House Alpha - Backend Dev',
        position: 'Junior/Mid .NET & Node.js Developer',
        technologies: ['TypeScript', 'NestJS', 'MongoDB', 'Docker'],
        status: JobOfferStatus.ANSWERED,
        company: 'Software House Alpha',
        hasFuture: true,
        statusHistory: [
          { status: JobOfferStatus.TO_SEND, changedAt: daysAgo(10) },
          { status: JobOfferStatus.SENT, changedAt: daysAgo(9) },
          { status: JobOfferStatus.ANSWERED, changedAt: daysAgo(6) },
        ],
      },
      {
        userId: user._id,
        title: 'FinTech Beta - Fullstack Engineer',
        position: 'Fullstack TypeScript Developer',
        technologies: ['TypeScript', 'Angular', 'NestJS', 'PostgreSQL'],
        status: JobOfferStatus.ANSWERED,
        company: 'FinTech Beta',
        hasFuture: true,
        statusHistory: [
          { status: JobOfferStatus.SENT, changedAt: daysAgo(7) },
          { status: JobOfferStatus.ANSWERED, changedAt: daysAgo(4) },
        ],
      },
      {
        userId: user._id,
        title: 'Corp Gamma - Ghosting Corp',
        position: 'Backend Developer',
        technologies: ['C#', '.NET 8', 'SQL Server'],
        status: JobOfferStatus.NOT_ANSWERED,
        company: 'Corp Gamma',
        hasFuture: false,
        statusHistory: [
          { status: JobOfferStatus.SENT, changedAt: daysAgo(21) },
          { status: JobOfferStatus.NOT_ANSWERED, changedAt: daysAgo(7) },
        ],
      },
      {
        userId: user._id,
        title: 'Startup Delta - Cloud Backend',
        position: 'Node.js Developer',
        technologies: ['Node.js', 'TypeScript', 'AWS', 'MongoDB'],
        status: JobOfferStatus.NOT_ANSWERED,
        hasFuture: false,
        company: 'Startup Delta',
        statusHistory: [
          { status: JobOfferStatus.SENT, changedAt: daysAgo(18) },
          { status: JobOfferStatus.NOT_ANSWERED, changedAt: daysAgo(4) },
        ],
      },
      {
        userId: user._id,
        title: 'Agency Epsilon - Cold Message LinkedIn',
        position: '.NET / TS Developer',
        technologies: ['C#', 'TypeScript', 'Docker'],
        status: JobOfferStatus.NOT_ANSWERED,
        hasFuture: true,
        company: 'Agency Epsilon',
        statusHistory: [
          { status: JobOfferStatus.SENT, changedAt: daysAgo(15) },
          { status: JobOfferStatus.NOT_ANSWERED, changedAt: daysAgo(1) },
        ],
      },
      {
        userId: user._id,
        title: 'Tech Zeta - Platform Team',
        position: 'Backend Engineer',
        technologies: ['NestJS', 'TypeScript', 'Redis', 'MongoDB'],
        status: JobOfferStatus.SENT,
        company: 'Tech Zeta',
        hasFuture: true,
        statusHistory: [{ status: JobOfferStatus.SENT, changedAt: daysAgo(3) }],
      },
      {
        userId: user._id,
        title: 'E-commerce Eta - Core API',
        position: 'Mid Backend Developer',
        technologies: ['C#', '.NET', 'RabbitMQ'],
        status: JobOfferStatus.SENT,
        company: 'E-commerce Eta',
        hasFuture: true,
        statusHistory: [{ status: JobOfferStatus.SENT, changedAt: daysAgo(2) }],
      },
      {
        userId: user._id,
        title: 'Studio Theta - Web Systems',
        position: 'TypeScript Developer',
        technologies: ['TypeScript', 'NestJS', 'Vue'],
        status: JobOfferStatus.SENT,
        hasFuture: false,
        company: 'Studio Theta',
        statusHistory: [{ status: JobOfferStatus.SENT, changedAt: daysAgo(1) }],
      },
      {
        userId: user._id,
        title: 'AI Lab Iota - Przygotować CV pod ofertę',
        position: 'Backend & AI Integration Dev',
        technologies: ['TypeScript', 'NestJS', 'Python'],
        status: JobOfferStatus.TO_SEND,
        hasFuture: true,
        company: 'AI Lab Iota',
        statusHistory: [{ status: JobOfferStatus.TO_SEND, changedAt: now }],
      },
      {
        userId: user._id,
        title: 'GameDev Kappa - Backend Services',
        position: 'C# / Node.js Developer',
        technologies: ['C#', 'Node.js', 'MongoDB'],
        status: JobOfferStatus.TO_SEND,
        hasFuture: true,
        company: 'GameDev Kappa',
        statusHistory: [{ status: JobOfferStatus.TO_SEND, changedAt: now }],
      },
    ];

    const created = await this._jobOfferModel.insertMany(sampleOffers);
    return created.length;
  }
}
