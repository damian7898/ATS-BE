import { OnModuleInit } from '@nestjs/common';
import { Activity, Application, Candidate, Department, Interview, Job, Settings, Skill, User } from './types';
export interface MockDatabase {
    users: User[];
    jobs: Job[];
    candidates: Candidate[];
    applications: Application[];
    interviews: Interview[];
    activities: Activity[];
    departments: Department[];
    skills: Skill[];
    settings: Settings;
}
export declare class MockDbService implements OnModuleInit {
    private readonly basePath;
    onModuleInit(): Promise<void>;
    readAll(): Promise<MockDatabase>;
    writeArray<T>(fileName: string, data: T[]): Promise<void>;
    writeObject<T>(fileName: string, data: T): Promise<void>;
    readArray<T>(fileName: string): Promise<T[]>;
    readObject<T>(fileName: string, fallback: T): Promise<T>;
    private ensureSeedData;
}
