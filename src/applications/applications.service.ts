import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { ActivityLoggerService } from '../common/activity-logger.service';
import { MockDbService } from '../common/mock-db.service';
import { Application } from '../common/types';
import {
  CreateApplicationDto,
  UpdateApplicationStageDto,
} from './applications.dto';

@Injectable()
export class ApplicationsService {
  constructor(
    private readonly db: MockDbService,
    private readonly activityLogger: ActivityLoggerService,
  ) {}

  async findAll(): Promise<Application[]> {
    return this.db.readArray<Application>('applications.json');
  }

  async create(payload: CreateApplicationDto): Promise<Application> {
    const applications = await this.findAll();
    const now = new Date().toISOString();
    const application: Application = {
      id: randomUUID(),
      stage: payload.stage ?? 'Applied',
      source: payload.source ?? 'careers',
      appliedAt: now,
      updatedAt: now,
      candidateId: payload.candidateId,
      jobId: payload.jobId,
    };

    applications.unshift(application);
    await this.db.writeArray('applications.json', applications);
    await this.activityLogger.log({
      actorId: 'usr-1',
      message: 'Candidate applied to a job',
      targetId: application.id,
      targetType: 'application',
      type: 'application_created',
    });
    return application;
  }

  async updateStage(
    id: string,
    payload: UpdateApplicationStageDto,
  ): Promise<Application> {
    const applications = await this.findAll();
    const index = applications.findIndex((item) => item.id === id);
    if (index < 0) {
      throw new NotFoundException('Application not found');
    }

    applications[index] = {
      ...applications[index],
      stage: payload.stage,
      updatedAt: new Date().toISOString(),
    };

    await this.db.writeArray('applications.json', applications);

    await this.activityLogger.log({
      actorId: 'usr-1',
      message: `Application moved to ${payload.stage}`,
      targetId: applications[index].id,
      targetType: 'application',
      type:
        payload.stage === 'Hired'
          ? 'candidate_hired'
          : 'application_stage_changed',
    });

    return applications[index];
  }
}
