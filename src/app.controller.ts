import { Controller, Get, Query } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('math')
  add(@Query('a') a: number, @Query('b') b: number) {
    return { result: this.appService.mathMethod(Number(a), Number(b)) };
  }
}
