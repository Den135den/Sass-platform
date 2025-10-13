import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DealService } from './deal.service';
import { Deal } from './entities/deal.entity';
import { DealListener } from './deal.listener';
import { Client } from '../crm/entities/crm.entity';
import { RedisService } from 'src/redis/redis.service';

@Module({
  imports: [TypeOrmModule.forFeature([Deal, Client])],
  providers: [DealService, RedisService],
  controllers: [DealListener],
})
export class DealModule {}
