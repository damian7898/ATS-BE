import { Application } from '../common/types';
import type { CreateApplicationDto, UpdateApplicationStageDto } from './applications.dto';
import { ApplicationsService } from './applications.service';
export declare class ApplicationsController {
    private readonly applicationsService;
    constructor(applicationsService: ApplicationsService);
    findAll(): Promise<Application[]>;
    create(payload: CreateApplicationDto): Promise<Application>;
    updateStage(id: string, payload: UpdateApplicationStageDto): Promise<Application>;
}
