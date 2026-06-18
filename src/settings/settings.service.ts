import { Injectable } from '@nestjs/common';
import { ActivityLoggerService } from '../common/activity-logger.service';
import { MockDbService } from '../common/mock-db.service';
import { Settings } from '../common/types';
import { UpdateSettingsDto } from './settings.dto';

@Injectable()
export class SettingsService {
  constructor(
    private readonly db: MockDbService,
    private readonly activityLogger: ActivityLoggerService,
  ) {}

  async getSettings(): Promise<Settings> {
    return this.db.readObject<Settings>('settings.json', {
      language: 'es',
      theme: 'light',
      updatedAt: new Date().toISOString(),
    });
  }

  async update(payload: UpdateSettingsDto): Promise<Settings> {
    const current = await this.getSettings();
    const updated: Settings = {
      ...current,
      ...payload,
      updatedAt: new Date().toISOString(),
    };

    await this.db.writeObject('settings.json', updated);
    await this.activityLogger.log({
      actorId: 'usr-1',
      message: 'Settings updated',
      targetId: 'settings',
      targetType: 'settings',
      type: 'settings_updated',
    });
    return updated;
  }
}
