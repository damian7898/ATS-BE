import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getApiInfo() {
    return {
      name: 'ATS Mock API',
      status: 'ok',
      version: '1.0.0',
      docs: '/api/dashboard, /api/jobs, /api/candidates, /api/applications, /api/interviews',
    };
  }
}
