import { Global, Module } from '@nestjs/common';
import { ActivityLoggerService } from './activity-logger.service';
import { MockDbService } from './mock-db.service';

@Global()
@Module({
  providers: [MockDbService, ActivityLoggerService],
  exports: [MockDbService, ActivityLoggerService],
})
export class CommonModule {}
