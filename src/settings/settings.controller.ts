import { Body, Controller, Get, Put } from '@nestjs/common';
import { Settings } from '../common/types';
import type { UpdateSettingsDto } from './settings.dto';
import { SettingsService } from './settings.service';

@Controller('settings')
export class SettingsController {
  constructor(private readonly settingsService: SettingsService) {}

  @Get()
  async getSettings(): Promise<Settings> {
    return this.settingsService.getSettings();
  }

  @Put()
  async update(@Body() payload: UpdateSettingsDto): Promise<Settings> {
    return this.settingsService.update(payload);
  }
}
