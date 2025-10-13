import { Module } from '@nestjs/common';
import { CrmService } from './crm.service';
import { CrmController } from './crm.listener';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Client } from './entities/crm.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Client])],
  providers: [CrmService],
  controllers: [CrmController],
})
export class CrmModule {}
