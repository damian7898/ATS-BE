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
exports.ApplicationsService = void 0;
const common_1 = require("@nestjs/common");
const node_crypto_1 = require("node:crypto");
const activity_logger_service_1 = require("../common/activity-logger.service");
const mock_db_service_1 = require("../common/mock-db.service");
let ApplicationsService = class ApplicationsService {
    db;
    activityLogger;
    constructor(db, activityLogger) {
        this.db = db;
        this.activityLogger = activityLogger;
    }
    async findAll() {
        return this.db.readArray('applications.json');
    }
    async create(payload) {
        const applications = await this.findAll();
        const now = new Date().toISOString();
        const application = {
            id: (0, node_crypto_1.randomUUID)(),
            stage: payload.stage ?? 'Applied',
            source: payload.source ?? 'careers',
            appliedAt: now,
            updatedAt: now,
            candidateId: payload.candidateId,
            jobId: payload.jobId,
        };
        applications.unshift(application);
        await this.db.writeArray('applications.json', applications);
        await this.activityLogger.log({
            actorId: 'usr-1',
            message: 'Candidate applied to a job',
            targetId: application.id,
            targetType: 'application',
            type: 'application_created',
        });
        return application;
    }
    async updateStage(id, payload) {
        const applications = await this.findAll();
        const index = applications.findIndex((item) => item.id === id);
        if (index < 0) {
            throw new common_1.NotFoundException('Application not found');
        }
        applications[index] = {
            ...applications[index],
            stage: payload.stage,
            updatedAt: new Date().toISOString(),
        };
        await this.db.writeArray('applications.json', applications);
        await this.activityLogger.log({
            actorId: 'usr-1',
            message: `Application moved to ${payload.stage}`,
            targetId: applications[index].id,
            targetType: 'application',
            type: payload.stage === 'Hired'
                ? 'candidate_hired'
                : 'application_stage_changed',
        });
        return applications[index];
    }
};
exports.ApplicationsService = ApplicationsService;
exports.ApplicationsService = ApplicationsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [mock_db_service_1.MockDbService,
        activity_logger_service_1.ActivityLoggerService])
], ApplicationsService);
//# sourceMappingURL=applications.service.js.map