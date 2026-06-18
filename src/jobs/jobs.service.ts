import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { ActivityLoggerService } from '../common/activity-logger.service';
import { MockDbService } from '../common/mock-db.service';
import { Job } from '../common/types';
import { CreateJobDto, UpdateJobDto } from './jobs.dto';

@Injectable()
export class JobsService {
  constructor(
    private readonly db: MockDbService,
    private readonly activityLogger: ActivityLoggerService,
  ) {}

  async findAll(): Promise<Job[]> {
    return this.db.readArray<Job>('jobs.json');
  }

  async findBySlug(slug: string): Promise<Job> {
    const jobs = await this.findAll();
    const job = jobs.find((item) => item.slug === slug);
    if (!job) {
      throw new NotFoundException('Job not found');
    }
    return job;
  }

  async create(payload: CreateJobDto): Promise<Job> {
    const jobs = await this.findAll();
    const now = new Date().toISOString();
    const job: Job = {
      id: randomUUID(),
      slug: payload.title
        .toLowerCase()
        .replace(/\s+/g, '-')
        .replace(/[^a-z0-9-]/g, ''),
      isActive: payload.status === 'open',
      createdBy: 'usr-1',
      createdAt: now,
      updatedAt: now,
      ...payload,
    };

    jobs.unshift(job);
    await this.db.writeArray('jobs.json', jobs);
    await this.activityLogger.log({
      actorId: 'usr-1',
      message: `Job ${job.title} created`,
      targetId: job.id,
      targetType: 'job',
      type: 'job_created',
    });

    return job;
  }

  async update(id: string, payload: UpdateJobDto): Promise<Job> {
    const jobs = await this.findAll();
    const index = jobs.findIndex((item) => item.id === id);

    if (index < 0) {
      throw new NotFoundException('Job not found');
    }

    const updated: Job = {
      ...jobs[index],
      ...payload,
      updatedAt: new Date().toISOString(),
    };

    jobs[index] = updated;
    await this.db.writeArray('jobs.json', jobs);
    await this.activityLogger.log({
      actorId: 'usr-1',
      message: `Job ${updated.title} updated`,
      targetId: updated.id,
      targetType: 'job',
      type: 'job_updated',
    });

    return updated;
  }

  async remove(id: string): Promise<{ success: true }> {
    const jobs = await this.findAll();
    const target = jobs.find((item) => item.id === id);

    if (!target) {
      throw new NotFoundException('Job not found');
    }

    await this.db.writeArray(
      'jobs.json',
      jobs.filter((item) => item.id !== id),
    );

    await this.activityLogger.log({
      actorId: 'usr-1',
      message: `Job ${target.title} deleted`,
      targetId: target.id,
      targetType: 'job',
      type: 'job_deleted',
    });

    return { success: true };
  }

  async duplicate(id: string): Promise<Job> {
    const jobs = await this.findAll();
    const original = jobs.find((item) => item.id === id);
    if (!original) {
      throw new NotFoundException('Job not found');
    }

    const now = new Date().toISOString();
    const copy: Job = {
      ...original,
      id: randomUUID(),
      slug: `${original.slug}-copy-${Date.now()}`,
      title: `${original.title} (Copy)`,
      status: 'draft',
      isActive: false,
      createdAt: now,
      updatedAt: now,
    };

    jobs.unshift(copy);
    await this.db.writeArray('jobs.json', jobs);
    return copy;
  }

  async toggleActive(id: string): Promise<Job> {
    const jobs = await this.findAll();
    const index = jobs.findIndex((item) => item.id === id);
    if (index < 0) {
      throw new NotFoundException('Job not found');
    }

    jobs[index] = {
      ...jobs[index],
      isActive: !jobs[index].isActive,
      updatedAt: new Date().toISOString(),
    };

    await this.db.writeArray('jobs.json', jobs);
    return jobs[index];
  }
}
