import { Job } from '../common/types';
import type { CreateJobDto, UpdateJobDto } from './jobs.dto';
import { JobsService } from './jobs.service';
export declare class JobsController {
    private readonly jobsService;
    constructor(jobsService: JobsService);
    findAll(): Promise<Job[]>;
    findBySlug(slug: string): Promise<Job>;
    create(payload: CreateJobDto): Promise<Job>;
    update(id: string, payload: UpdateJobDto): Promise<Job>;
    remove(id: string): Promise<{
        success: true;
    }>;
    duplicate(id: string): Promise<Job>;
    toggleActive(id: string): Promise<Job>;
}
