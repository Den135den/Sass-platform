import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Client } from './entities/crm.entity';
import { Repository } from 'typeorm';

@Injectable()
export class CrmService {
  constructor(
    @InjectRepository(Client)
    private readonly userRepo: Repository<Client>,
  ) {}

  async createClient(data: Partial<Client>): Promise<Client> {
    console.log('data', data);
    const user = this.userRepo.create(data);
    return this.userRepo.save(user);
  }

  async getDeals(clientId?: number) {
    if (clientId) {
      return await this.userRepo.findOne({
        where: { id: clientId },
        relations: ['deals'], // підтягуємо всі угоди цього клієнта
      });
    }
    return this.userRepo.find({ relations: ['deal'] });
  }

  async allDeals() {
    return await this.userRepo.find({ relations: ['deals', 'interections'] });
  }
}
