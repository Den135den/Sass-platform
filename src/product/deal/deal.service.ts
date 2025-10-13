import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Deal, DealStatus } from './entities/deal.entity';
import { Client } from '../crm/entities/crm.entity';
import { DealDto } from './dto/deal.dto';
import Redis from 'ioredis';
import { deal } from 'test/mock/deal.mock';

@Injectable()
export class DealService {
  constructor(
    @InjectRepository(Deal)
    private readonly dealRepo: Repository<Deal>,
    @InjectRepository(Client)
    private readonly clientRepo: Repository<Client>,
  ) {}

  async createDeal(dto: DealDto): Promise<Deal> {
    const client = await this.clientRepo.findOne({
      where: { id: dto.client.id },
    });
    if (!client)
      throw new NotFoundException(`Client with id ${dto.client.id} not found`);

    const updatedClient = this.clientRepo.merge(client, dto.client);
    await this.clientRepo.save(updatedClient);

    const deal = new Deal();
    deal.title = dto.title;
    deal.amount = dto.amount;
    deal.stage = dto.stage;
    deal.client = updatedClient;
    deal.status = dto.status as unknown as DealStatus;
    deal.createdAt = dto.createdAt ? new Date(dto.createdAt) : new Date();
    deal.updatedAt = dto.updatedAt ? new Date(dto.updatedAt) : new Date();
    return await this.dealRepo.save(deal);
  }

  async getDeals(id?: number) {
    let result;
    const connectRedis = new Redis({ host: '127.0.0.1', port: 6379 });

    const dealGetRedis = await connectRedis.get(`get_one_deal_${id}`);

    if (dealGetRedis) {
      console.log('✅ Взято з кешу');
      return JSON.parse(dealGetRedis);
    }

    if (id) {
      result = await this.dealRepo.findOne({
        where: { id },
        relations: ['client'],
      });
    } else {
      result = await this.dealRepo.find({ relations: ['client'] });
    }

    if (result) {
      await connectRedis.set(
        `get_one_deal_${id}`,
        JSON.stringify(result),
        'EX',
        300,
      );
      console.log('💾 Збережено у кеш на 5 хвилин');
    }

    return result;
  }

  async getAllDeals() {
    return await this.dealRepo.find({ relations: ['client'] });
  }

  async deleteDeal(id: number) {
    const deal = await this.dealRepo.findOne({ where: { id } });

    console.log('dealll', deal);

    if (!deal) {
      return new NotFoundException(`Deal with id ${id} not found`);
    }

    return await this.dealRepo.remove(deal);
  }

  async updateDeal(payload: { id: number; bodyTasks: any }) {
    // 🔥 переконайся, що це саме dealRepo
    const deal = await this.dealRepo.findOne({ where: { id: payload.id } });

    console.log('deal', deal);
    if (!deal) {
      throw new NotFoundException(`Deal with id ${payload.id} not found`);
    }

    Object.assign(deal, payload.bodyTasks);
    return await this.dealRepo.save(deal);
  }
}
// { where: { client: { id: clientId } }, relations: ['client'] }
