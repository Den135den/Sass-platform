import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DealService } from './deal.service';
import { Deal } from './entities/deal.entity';
import { DealListener } from './deal.listener';
import { Client } from '../crm/entities/crm.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Deal, Client])],
  providers: [DealService],
  controllers: [DealListener],
})
export class DealModule {}
