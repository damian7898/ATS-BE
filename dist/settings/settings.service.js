"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SettingsService = void 0;
const common_1 = require("@nestjs/common");
const activity_logger_service_1 = require("../common/activity-logger.service");
const mock_db_service_1 = require("../common/mock-db.service");
let SettingsService = class SettingsService {
    db;
    activityLogger;
    constructor(db, activityLogger) {
        this.db = db;
        this.activityLogger = activityLogger;
    }
    async getSettings() {
        return this.db.readObject('settings.json', {
            language: 'es',
            theme: 'light',
            updatedAt: new Date().toISOString(),
        });
    }
    async update(payload) {
        const current = await this.getSettings();
        const updated = {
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
};
exports.SettingsService = SettingsService;
exports.SettingsService = SettingsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [mock_db_service_1.MockDbService,
        activity_logger_service_1.ActivityLoggerService])
], SettingsService);
//# sourceMappingURL=settings.service.js.map