import { Controller } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';
import { InterectionService } from './interection.service';

@Controller()
export class InterectionlListener {
  constructor(private readonly interection: InterectionService) {}

  @EventPattern('interection_created')
  async handleDealCreated(@Payload() data: any) {
    // return this.dealService.createDeal(data);
    await this.interection.createInterection(data);
  }
}
