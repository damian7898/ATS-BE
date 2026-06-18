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
exports.CandidatesService = void 0;
const common_1 = require("@nestjs/common");
const node_crypto_1 = require("node:crypto");
const mock_db_service_1 = require("../common/mock-db.service");
let CandidatesService = class CandidatesService {
    db;
    constructor(db) {
        this.db = db;
    }
    async findAll(filters) {
        const candidates = await this.db.readArray('candidates.json');
        return candidates.filter((candidate) => {
            const fullName = `${candidate.firstName} ${candidate.lastName}`.toLowerCase();
            const byName = filters?.name
                ? fullName.includes(filters.name.toLowerCase())
                : true;
            const bySkill = filters?.skill
                ? candidate.skills.some((skill) => skill.toLowerCase().includes(filters.skill.toLowerCase()))
                : true;
            const byLocation = filters?.location
                ? candidate.location
                    .toLowerCase()
                    .includes(filters.location.toLowerCase())
                : true;
            const byStatus = filters?.status
                ? candidate.status === filters.status
                : true;
            return byName && bySkill && byLocation && byStatus;
        });
    }
    async findOne(id) {
        const candidates = await this.db.readArray('candidates.json');
        const candidate = candidates.find((item) => item.id === id);
        if (!candidate) {
            throw new common_1.NotFoundException('Candidate not found');
        }
        return candidate;
    }
    async create(payload) {
        const candidates = await this.db.readArray('candidates.json');
        const now = new Date().toISOString();
        const candidate = {
            id: (0, node_crypto_1.randomUUID)(),
            status: payload.status ?? 'Applied',
            createdAt: now,
            updatedAt: now,
            ...payload,
        };
        candidates.unshift(candidate);
        await this.db.writeArray('candidates.json', candidates);
        return candidate;
    }
    async update(id, payload) {
        const candidates = await this.db.readArray('candidates.json');
        const index = candidates.findIndex((item) => item.id === id);
        if (index < 0) {
            throw new common_1.NotFoundException('Candidate not found');
        }
        candidates[index] = {
            ...candidates[index],
            ...payload,
            updatedAt: new Date().toISOString(),
        };
        await this.db.writeArray('candidates.json', candidates);
        return candidates[index];
    }
};
exports.CandidatesService = CandidatesService;
exports.CandidatesService = CandidatesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [mock_db_service_1.MockDbService])
], CandidatesService);
//# sourceMappingURL=candidates.service.js.map