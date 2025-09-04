import { Module } from '@nestjs/common';
import { HttpLoggerService } from './logger.service';

@Module({
  providers: [HttpLoggerService],
  exports: [HttpLoggerService],
})
export class LoggerModule {}
