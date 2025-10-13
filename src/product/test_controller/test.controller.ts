// deal-producer.controller.ts
import {
  Controller,
  Post,
  Body,
  UseGuards,
  Param,
  ParseIntPipe,
  Get,
  Delete,
  Put,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { lastValueFrom } from 'rxjs';
import { AuthService } from 'src/auth/auth.service';
import { JwtAuthGuard } from 'src/auth/guards/auth.guard';
import { ClientRabbit } from 'src/exchange/rabbot.providers';
import { DealDto } from '../deal/dto/deal.dto';
import { RolesGuard } from 'src/auth/guards/roles.guard';

@Controller()
@UseGuards(JwtAuthGuard, RolesGuard)
export class TestController extends AuthService {
  constructor(userServiceClient: ClientRabbit, jwtService: JwtService) {
    super(userServiceClient, jwtService);
  }

  //deals
  //@UseGuards(JwtAuthGuard)
  @Post('create')
  async createDeal(@Body() dealData: DealDto) {
    // шлемо в RabbitMQ подію
    console.log('delData', dealData);
    await lastValueFrom(this.client.emit('deal_created', dealData));
    return { status: 'sent', data: dealData };
  }

  @Get('deals/:id')
  async getOneDeal(@Param('id', ParseIntPipe) id: number) {
    const clientData = await lastValueFrom(
      this.client.send('get_one_deal', id),
    );
    return clientData;
  }

  @Get('deals')
  async getAllDeal() {
    const clientData = await lastValueFrom(
      this.client.send('get_all_deal', {}),
    );
    return clientData;
  }

  //@UseGuards(JwtAuthGuard)
  @Put('deals/:id')
  async updateTask(
    @Param('id', ParseIntPipe) id: number,
    @Body() bodyTasks: any,
  ) {
    const payload = { id, bodyTasks };
    const clientData = await lastValueFrom(
      this.client.send('update_deal', payload),
    );
    return clientData;
  }

  @Delete('deals/:id')
  async delete(@Param('id', ParseIntPipe) id: number) {
    await lastValueFrom(this.client.emit('delete_deal', id));
    return `Delete deals from id ${id}`;
  }

  //CLient
  @Get('client/:id')
  async getOneClient(@Param('id', ParseIntPipe) id: number) {
    console.log('id', id);
    const clientData = await lastValueFrom(this.client.send('get_client', id));
    return clientData;
  }

  @Get('client')
  async getAllClient() {
    const clientData = await lastValueFrom(
      this.client.send('get_all_client', {}),
    );
    return clientData;
  }

  //interection
  @Post('interection')
  async interection(@Body() interectionData: any) {
    console.log('delData', interectionData);
    await lastValueFrom(
      this.client.emit('interection_created', interectionData),
    );
    return { status: 'sent', data: interectionData };
  }
}
