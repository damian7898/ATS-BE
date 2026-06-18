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
exports.DashboardService = void 0;
const common_1 = require("@nestjs/common");
const mock_db_service_1 = require("../common/mock-db.service");
const constants_1 = require("../common/constants");
let DashboardService = class DashboardService {
    db;
    constructor(db) {
        this.db = db;
    }
    async getSummary() {
        const [jobs, applications, candidates, interviews] = await Promise.all([
            this.db.readArray('jobs.json'),
            this.db.readArray('applications.json'),
            this.db.readArray('candidates.json'),
            this.db.readArray('interviews.json'),
        ]);
        const hires = applications.filter((item) => item.stage === 'Hired').length;
        const rejections = applications.filter((item) => item.stage === 'Rejected').length;
        const avgHiringTimeDays = this.computeAverageHiringTime(applications);
        return {
            kpis: {
                openJobs: jobs.filter((item) => item.status === 'open').length,
                closedJobs: jobs.filter((item) => item.status === 'closed').length,
                totalCandidates: candidates.length,
                totalInterviews: interviews.length,
                hires,
                rejections,
                avgHiringTimeDays,
            },
            applicationsByStage: constants_1.STAGES.map((stage) => ({
                stage,
                value: applications.filter((item) => item.stage === stage).length,
            })),
            hiresPerMonth: this.getHiresPerMonth(applications),
        };
    }
    computeAverageHiringTime(applications) {
        const hired = applications.filter((item) => item.stage === 'Hired');
        if (hired.length === 0) {
            return 0;
        }
        const totalDays = hired.reduce((acc, item) => {
            const start = new Date(item.appliedAt).getTime();
            const end = new Date(item.updatedAt).getTime();
            return acc + Math.max(1, Math.round((end - start) / 86400000));
        }, 0);
        return Math.round(totalDays / hired.length);
    }
    getHiresPerMonth(applications) {
        const monthMap = new Map();
        applications
            .filter((item) => item.stage === 'Hired')
            .forEach((item) => {
            const month = new Date(item.updatedAt).toISOString().slice(0, 7);
            monthMap.set(month, (monthMap.get(month) ?? 0) + 1);
        });
        if (monthMap.size === 0) {
            return [
                { month: '2026-01', value: 1 },
                { month: '2026-02', value: 2 },
                { month: '2026-03', value: 3 },
            ];
        }
        return Array.from(monthMap.entries()).map(([month, value]) => ({
            month,
            value,
        }));
    }
};
exports.DashboardService = DashboardService;
exports.DashboardService = DashboardService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [mock_db_service_1.MockDbService])
], DashboardService);
//# sourceMappingURL=dashboard.service.js.map