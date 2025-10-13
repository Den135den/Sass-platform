import { Module } from '@nestjs/common';
import { InterectionlListener } from './interection.listener';
import { Interection } from './entities/interection.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InterectionService } from './interection.service';

@Module({
  imports: [TypeOrmModule.forFeature([Interection])],
  providers: [InterectionService],
  controllers: [InterectionlListener],
})
export class InterectionModule {}
