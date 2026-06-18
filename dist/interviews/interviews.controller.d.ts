import { Interview } from '../common/types';
import type { CreateInterviewDto, UpdateInterviewDto } from './interviews.dto';
import { InterviewsService } from './interviews.service';
export declare class InterviewsController {
    private readonly interviewsService;
    constructor(interviewsService: InterviewsService);
    findAll(): Promise<Interview[]>;
    create(payload: CreateInterviewDto): Promise<Interview>;
    update(id: string, payload: UpdateInterviewDto): Promise<Interview>;
    remove(id: string): Promise<{
        success: true;
    }>;
}
