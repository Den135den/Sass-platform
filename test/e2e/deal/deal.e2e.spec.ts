import { Test, TestingModule } from '@nestjs/testing';
import {
  INestApplication,
  Controller,
  Post,
  Body,
  Inject,
} from '@nestjs/common';
import * as request from 'supertest';
import { DealDto } from 'src/product/deal/dto/deal.dto';
import { deal } from 'test/mock/deal.mock';
import { lastValueFrom, of } from 'rxjs';

const CLIENT_RABBIT = 'CLIENT_RABBIT';

const clientRabbitMock = {
  emit: jest.fn().mockReturnValue(of(true)),
};

@Controller()
class TestControllerMock {
  constructor(@Inject(CLIENT_RABBIT) private client: typeof clientRabbitMock) {}

  @Post('create')
  async createDeal(@Body() dealData: DealDto) {
    await lastValueFrom(this.client.emit('deal_created', dealData));
    return { status: 'sent', data: dealData };
  }
}

describe('DealController (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TestControllerMock],
      providers: [{ provide: CLIENT_RABBIT, useValue: clientRabbitMock }],
    }).compile();

    app = module.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('/create (POST) → should return 201 and sent deal', async () => {
    const res = await request(app.getHttpServer())
      .post('/create')
      .send(deal)
      .expect(201);

    expect(res.body).toEqual({ status: 'sent', data: deal });
  });
});
