import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { ActivityLoggerService } from '../common/activity-logger.service';
import { MockDbService } from '../common/mock-db.service';
import { Interview } from '../common/types';
import { CreateInterviewDto, UpdateInterviewDto } from './interviews.dto';

@Injectable()
export class InterviewsService {
  constructor(
    private readonly db: MockDbService,
    private readonly activityLogger: ActivityLoggerService,
  ) {}

  async findAll(): Promise<Interview[]> {
    return this.db.readArray<Interview>('interviews.json');
  }

  async create(payload: CreateInterviewDto): Promise<Interview> {
    const interviews = await this.findAll();
    const now = new Date().toISOString();
    const interview: Interview = {
      id: randomUUID(),
      createdAt: now,
      updatedAt: now,
      ...payload,
    };

    interviews.unshift(interview);
    await this.db.writeArray('interviews.json', interviews);
    await this.activityLogger.log({
      actorId: 'usr-1',
      message: 'Interview created',
      targetId: interview.id,
      targetType: 'interview',
      type: 'interview_created',
    });
    return interview;
  }

  async update(id: string, payload: UpdateInterviewDto): Promise<Interview> {
    const interviews = await this.findAll();
    const index = interviews.findIndex((item) => item.id === id);
    if (index < 0) {
      throw new NotFoundException('Interview not found');
    }

    interviews[index] = {
      ...interviews[index],
      ...payload,
      updatedAt: new Date().toISOString(),
    };

    await this.db.writeArray('interviews.json', interviews);
    return interviews[index];
  }

  async remove(id: string): Promise<{ success: true }> {
    const interviews = await this.findAll();
    const exists = interviews.some((item) => item.id === id);
    if (!exists) {
      throw new NotFoundException('Interview not found');
    }

    await this.db.writeArray(
      'interviews.json',
      interviews.filter((item) => item.id !== id),
    );

    return { success: true };
  }
}
