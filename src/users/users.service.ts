import { Injectable } from '@nestjs/common';
import { MockDbService } from '../common/mock-db.service';
import { User } from '../common/types';

@Injectable()
export class UsersService {
  constructor(private readonly db: MockDbService) {}

  async findAll(): Promise<User[]> {
    return this.db.readArray<User>('users.json');
  }
}
