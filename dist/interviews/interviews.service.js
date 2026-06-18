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
exports.InterviewsService = void 0;
const common_1 = require("@nestjs/common");
const node_crypto_1 = require("node:crypto");
const activity_logger_service_1 = require("../common/activity-logger.service");
const mock_db_service_1 = require("../common/mock-db.service");
let InterviewsService = class InterviewsService {
    db;
    activityLogger;
    constructor(db, activityLogger) {
        this.db = db;
        this.activityLogger = activityLogger;
    }
    async findAll() {
        return this.db.readArray('interviews.json');
    }
    async create(payload) {
        const interviews = await this.findAll();
        const now = new Date().toISOString();
        const interview = {
            id: (0, node_crypto_1.randomUUID)(),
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
    async update(id, payload) {
        const interviews = await this.findAll();
        const index = interviews.findIndex((item) => item.id === id);
        if (index < 0) {
            throw new common_1.NotFoundException('Interview not found');
        }
        interviews[index] = {
            ...interviews[index],
            ...payload,
            updatedAt: new Date().toISOString(),
        };
        await this.db.writeArray('interviews.json', interviews);
        return interviews[index];
    }
    async remove(id) {
        const interviews = await this.findAll();
        const exists = interviews.some((item) => item.id === id);
        if (!exists) {
            throw new common_1.NotFoundException('Interview not found');
        }
        await this.db.writeArray('interviews.json', interviews.filter((item) => item.id !== id));
        return { success: true };
    }
};
exports.InterviewsService = InterviewsService;
exports.InterviewsService = InterviewsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [mock_db_service_1.MockDbService,
        activity_logger_service_1.ActivityLoggerService])
], InterviewsService);
//# sourceMappingURL=interviews.service.js.map