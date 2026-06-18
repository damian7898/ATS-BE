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
exports.JobsService = void 0;
const common_1 = require("@nestjs/common");
const node_crypto_1 = require("node:crypto");
const activity_logger_service_1 = require("../common/activity-logger.service");
const mock_db_service_1 = require("../common/mock-db.service");
let JobsService = class JobsService {
    db;
    activityLogger;
    constructor(db, activityLogger) {
        this.db = db;
        this.activityLogger = activityLogger;
    }
    async findAll() {
        return this.db.readArray('jobs.json');
    }
    async findBySlug(slug) {
        const jobs = await this.findAll();
        const job = jobs.find((item) => item.slug === slug);
        if (!job) {
            throw new common_1.NotFoundException('Job not found');
        }
        return job;
    }
    async create(payload) {
        const jobs = await this.findAll();
        const now = new Date().toISOString();
        const job = {
            id: (0, node_crypto_1.randomUUID)(),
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
    async update(id, payload) {
        const jobs = await this.findAll();
        const index = jobs.findIndex((item) => item.id === id);
        if (index < 0) {
            throw new common_1.NotFoundException('Job not found');
        }
        const updated = {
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
    async remove(id) {
        const jobs = await this.findAll();
        const target = jobs.find((item) => item.id === id);
        if (!target) {
            throw new common_1.NotFoundException('Job not found');
        }
        await this.db.writeArray('jobs.json', jobs.filter((item) => item.id !== id));
        await this.activityLogger.log({
            actorId: 'usr-1',
            message: `Job ${target.title} deleted`,
            targetId: target.id,
            targetType: 'job',
            type: 'job_deleted',
        });
        return { success: true };
    }
    async duplicate(id) {
        const jobs = await this.findAll();
        const original = jobs.find((item) => item.id === id);
        if (!original) {
            throw new common_1.NotFoundException('Job not found');
        }
        const now = new Date().toISOString();
        const copy = {
            ...original,
            id: (0, node_crypto_1.randomUUID)(),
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
    async toggleActive(id) {
        const jobs = await this.findAll();
        const index = jobs.findIndex((item) => item.id === id);
        if (index < 0) {
            throw new common_1.NotFoundException('Job not found');
        }
        jobs[index] = {
            ...jobs[index],
            isActive: !jobs[index].isActive,
            updatedAt: new Date().toISOString(),
        };
        await this.db.writeArray('jobs.json', jobs);
        return jobs[index];
    }
};
exports.JobsService = JobsService;
exports.JobsService = JobsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [mock_db_service_1.MockDbService,
        activity_logger_service_1.ActivityLoggerService])
], JobsService);
//# sourceMappingURL=jobs.service.js.map