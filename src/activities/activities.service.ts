import { Injectable } from '@nestjs/common';
import { MockDbService } from '../common/mock-db.service';
import { Activity } from '../common/types';

@Injectable()
export class ActivitiesService {
  constructor(private readonly db: MockDbService) {}

  async findAll(): Promise<Activity[]> {
    return this.db.readArray<Activity>('activities.json');
  }
}
