import { Controller } from '@nestjs/common';
import { EventPattern } from '@nestjs/microservices';
import { DealService } from './deal.service';
import { DealDto } from './dto/deal.dto';

@Controller()
export class DealListener {
  constructor(private readonly dealService: DealService) {}

  @EventPattern('deal_created')
  async handleDealCreated(payload: DealDto) {
    console.log('payload', payload);
    return await this.dealService.createDeal(payload);
  }

  @EventPattern('get_one_deal')
  async getDeal(data: any) {
    return await this.dealService.getDeals(data);
  }

  @EventPattern('get_all_deal')
  async allDeal() {
    return await this.dealService.getAllDeals();
  }

  @EventPattern('delete_deal')
  async deleteDeal(id) {
    return await this.dealService.deleteDeal(id);
  }

  @EventPattern('update_deal')
  async updateDeal(payload) {
    console.log('updete', payload);
    return await this.dealService.updateDeal(payload);
  }
}
