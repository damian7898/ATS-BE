import { Settings } from '../common/types';
import type { UpdateSettingsDto } from './settings.dto';
import { SettingsService } from './settings.service';
export declare class SettingsController {
    private readonly settingsService;
    constructor(settingsService: SettingsService);
    getSettings(): Promise<Settings>;
    update(payload: UpdateSettingsDto): Promise<Settings>;
}
