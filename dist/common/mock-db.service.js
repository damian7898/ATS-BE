"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MockDbService = void 0;
const common_1 = require("@nestjs/common");
const node_fs_1 = require("node:fs");
const node_path_1 = require("node:path");
const node_crypto_1 = require("node:crypto");
const constants_1 = require("./constants");
let MockDbService = class MockDbService {
    basePath = (0, node_path_1.join)(process.cwd(), 'src', 'mock-data');
    async onModuleInit() {
        await this.ensureSeedData();
    }
    async readAll() {
        const [users, jobs, candidates, applications, interviews, activities, departments, skills, settings,] = await Promise.all([
            this.readArray('users.json'),
            this.readArray('jobs.json'),
            this.readArray('candidates.json'),
            this.readArray('applications.json'),
            this.readArray('interviews.json'),
            this.readArray('activities.json'),
            this.readArray('departments.json'),
            this.readArray('skills.json'),
            this.readObject('settings.json', {
                language: 'es',
                theme: 'light',
                updatedAt: new Date().toISOString(),
            }),
        ]);
        return {
            users,
            jobs,
            candidates,
            applications,
            interviews,
            activities,
            departments,
            skills,
            settings,
        };
    }
    async writeArray(fileName, data) {
        await node_fs_1.promises.writeFile((0, node_path_1.join)(this.basePath, fileName), JSON.stringify(data, null, 2), 'utf-8');
    }
    async writeObject(fileName, data) {
        await node_fs_1.promises.writeFile((0, node_path_1.join)(this.basePath, fileName), JSON.stringify(data, null, 2), 'utf-8');
    }
    async readArray(fileName) {
        const path = (0, node_path_1.join)(this.basePath, fileName);
        try {
            const content = await node_fs_1.promises.readFile(path, 'utf-8');
            const parsed = JSON.parse(content);
            if (!Array.isArray(parsed)) {
                return [];
            }
            return parsed;
        }
        catch {
            return [];
        }
    }
    async readObject(fileName, fallback) {
        const path = (0, node_path_1.join)(this.basePath, fileName);
        try {
            const content = await node_fs_1.promises.readFile(path, 'utf-8');
            return JSON.parse(content);
        }
        catch {
            return fallback;
        }
    }
    async ensureSeedData() {
        const db = await this.readAll();
        const hasSeed = db.users.length > 0 &&
            db.jobs.length > 0 &&
            db.candidates.length > 0 &&
            db.applications.length > 0 &&
            db.interviews.length > 0;
        if (hasSeed) {
            return;
        }
        const now = new Date().toISOString();
        const departments = [
            {
                id: 'dep-eng',
                name: 'Engineering',
                description: 'Product engineering',
            },
            { id: 'dep-data', name: 'Data', description: 'Analytics and BI' },
            { id: 'dep-hr', name: 'HR', description: 'People operations' },
            { id: 'dep-prod', name: 'Product', description: 'Product management' },
            { id: 'dep-design', name: 'Design', description: 'UX and visual design' },
        ];
        const skills = [
            'TypeScript',
            'React',
            'Next.js',
            'Node.js',
            'NestJS',
            'Python',
            'FastAPI',
            'Docker',
            'AWS',
            'PostgreSQL',
            'GraphQL',
            'Figma',
            'SQL',
            'Kubernetes',
            'CI/CD',
        ].map((name, index) => ({
            id: `skill-${index + 1}`,
            name,
            category: 'technical',
        }));
        const roles = [
            'Admin',
            'Recruiter',
            'Hiring Manager',
            'Interviewer',
            'Viewer',
        ];
        const users = Array.from({ length: 10 }).map((_, index) => ({
            id: `usr-${index + 1}`,
            firstName: `User${index + 1}`,
            lastName: 'ATS',
            email: `user${index + 1}@company.com`,
            role: roles[index % roles.length],
            active: true,
            createdAt: now,
            updatedAt: now,
        }));
        const locations = ['Madrid', 'Barcelona', 'CDMX', 'Bogota', 'Buenos Aires'];
        const modalities = ['onsite', 'remote', 'hybrid'];
        const employmentTypes = [
            'full-time',
            'part-time',
            'contract',
            'internship',
        ];
        const jobStatuses = ['open', 'closed', 'draft'];
        const jobs = Array.from({ length: 20 }).map((_, index) => {
            const title = `Position ${index + 1}`;
            const slug = title.toLowerCase().replace(/\s+/g, '-');
            return {
                id: `job-${index + 1}`,
                slug,
                title,
                description: `Job description for ${title}`,
                requirements: [
                    'Communication',
                    'Teamwork',
                    skills[index % skills.length].name,
                ],
                salary: `${30000 + index * 1200} EUR`,
                location: locations[index % locations.length],
                department: departments[index % departments.length].name,
                modality: modalities[index % modalities.length],
                employmentType: employmentTypes[index % employmentTypes.length],
                status: jobStatuses[index % jobStatuses.length],
                isActive: index % 5 !== 0,
                createdBy: users[index % users.length].id,
                createdAt: now,
                updatedAt: now,
            };
        });
        const candidates = Array.from({ length: 50 }).map((_, index) => ({
            id: `cand-${index + 1}`,
            firstName: `Candidate${index + 1}`,
            lastName: 'Profile',
            email: `candidate${index + 1}@mail.com`,
            phone: `+34 600 000 ${String(index + 1).padStart(3, '0')}`,
            linkedin: `https://linkedin.com/in/candidate${index + 1}`,
            github: `https://github.com/candidate${index + 1}`,
            cvUrl: `https://cv.example.com/candidate${index + 1}.pdf`,
            location: locations[index % locations.length],
            status: constants_1.STAGES[index % constants_1.STAGES.length],
            skills: [
                skills[index % skills.length].name,
                skills[(index + 2) % skills.length].name,
            ],
            summary: 'Experienced professional with strong technical background.',
            createdAt: now,
            updatedAt: now,
        }));
        const applications = Array.from({ length: 100 }).map((_, index) => ({
            id: `app-${index + 1}`,
            candidateId: candidates[index % candidates.length].id,
            jobId: jobs[index % jobs.length].id,
            stage: constants_1.STAGES[index % constants_1.STAGES.length],
            source: index % 2 === 0 ? 'careers' : 'referral',
            appliedAt: now,
            updatedAt: now,
        }));
        const interviews = Array.from({ length: 25 }).map((_, index) => ({
            id: `int-${index + 1}`,
            candidateId: candidates[index % candidates.length].id,
            jobId: jobs[index % jobs.length].id,
            interviewerId: users[(index + 2) % users.length].id,
            date: new Date(Date.now() + index * 86400000).toISOString(),
            notes: `Interview notes ${index + 1}`,
            score: 60 + (index % 40),
            createdAt: now,
            updatedAt: now,
        }));
        const activities = [
            {
                id: (0, node_crypto_1.randomUUID)(),
                type: 'job_created',
                actorId: users[0].id,
                targetType: 'job',
                targetId: jobs[0].id,
                message: 'Initial seed created.',
                createdAt: now,
            },
        ];
        await Promise.all([
            this.writeArray('departments.json', departments),
            this.writeArray('skills.json', skills),
            this.writeArray('users.json', users),
            this.writeArray('jobs.json', jobs),
            this.writeArray('candidates.json', candidates),
            this.writeArray('applications.json', applications),
            this.writeArray('interviews.json', interviews),
            this.writeArray('activities.json', activities),
            this.writeObject('settings.json', {
                language: 'es',
                theme: 'light',
                updatedAt: now,
            }),
        ]);
    }
};
exports.MockDbService = MockDbService;
exports.MockDbService = MockDbService = __decorate([
    (0, common_1.Injectable)()
], MockDbService);
//# sourceMappingURL=mock-db.service.js.map