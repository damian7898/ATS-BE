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
exports.ActivityLoggerService = void 0;
const common_1 = require("@nestjs/common");
const node_crypto_1 = require("node:crypto");
const mock_db_service_1 = require("./mock-db.service");
let ActivityLoggerService = class ActivityLoggerService {
    db;
    constructor(db) {
        this.db = db;
    }
    async log(entry) {
        const activities = await this.db.readArray('activities.json');
        const activity = {
            id: (0, node_crypto_1.randomUUID)(),
            createdAt: new Date().toISOString(),
            ...entry,
        };
        activities.unshift(activity);
        await this.db.writeArray('activities.json', activities.slice(0, 500));
    }
};
exports.ActivityLoggerService = ActivityLoggerService;
exports.ActivityLoggerService = ActivityLoggerService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [mock_db_service_1.MockDbService])
], ActivityLoggerService);
//# sourceMappingURL=activity-logger.service.js.map