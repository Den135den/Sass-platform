import { Controller } from '@nestjs/common';
import { CrmService } from './crm.service';
import { EventPattern, Payload } from '@nestjs/microservices';
import { CreateClientDto } from './dto/crm.dto';

@Controller('crm')
export class CrmController {
  constructor(private readonly crmService: CrmService) {}

  @EventPattern('user_created')
  async handleNewUSer(@Payload() data: CreateClientDto) {
    await this.crmService.createClient(data);
  }

  @EventPattern('get_client')
  async getClient(data: any) {
    return await this.crmService.getDeals(data);
  }

  @EventPattern('get_all_client')
  async allClient() {
    return await this.crmService.allDeals();
  }
}
