import { Injectable } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { MockDbService } from './mock-db.service';
import { Activity } from './types';

@Injectable()
export class ActivityLoggerService {
  constructor(private readonly db: MockDbService) {}

  async log(entry: Omit<Activity, 'id' | 'createdAt'>): Promise<void> {
    const activities = await this.db.readArray<Activity>('activities.json');
    const activity: Activity = {
      id: randomUUID(),
      createdAt: new Date().toISOString(),
      ...entry,
    };

    activities.unshift(activity);
    await this.db.writeArray('activities.json', activities.slice(0, 500));
  }
}
