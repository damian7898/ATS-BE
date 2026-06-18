"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AiService = void 0;
const common_1 = require("@nestjs/common");
let AiService = class AiService {
    parseCv() {
        return {
            name: 'John Doe',
            email: 'john@doe.com',
            skills: ['Python', 'FastAPI', 'Docker'],
        };
    }
    match(job, candidate) {
        const jobSkills = (job?.requirements ?? []).map((item) => item.toLowerCase());
        const candidateSkills = (candidate?.skills ?? []).map((item) => item.toLowerCase());
        const matchingSkills = candidateSkills
            .filter((skill) => jobSkills.some((required) => required.includes(skill)))
            .slice(0, 5);
        const score = Math.min(99, Math.max(45, matchingSkills.length * 18 + 56));
        return {
            score,
            matchingSkills: matchingSkills.length > 0 ? matchingSkills : ['Python', 'FastAPI'],
        };
    }
    semanticSearch(query) {
        return [
            { id: 'cand-1', name: 'Candidate 1', reason: `Match for ${query}` },
            {
                id: 'cand-8',
                name: 'Candidate 8',
                reason: 'Strong API and backend experience',
            },
            {
                id: 'cand-17',
                name: 'Candidate 17',
                reason: 'Relevant technical interview score',
            },
        ];
    }
};
exports.AiService = AiService;
exports.AiService = AiService = __decorate([
    (0, common_1.Injectable)()
], AiService);
//# sourceMappingURL=ai.service.js.map