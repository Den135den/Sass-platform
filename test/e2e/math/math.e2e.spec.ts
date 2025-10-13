require('dotenv').config({ path: '.env' });

import { Test, TestingModule } from '@nestjs/testing';
import { AppModule } from 'src/app.module';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';

describe('Test AppModule (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = module.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('/math?a=5&b=5 (GET)', async () => {
    return request(app.getHttpServer())
      .get('/math?a=5&b=5')
      .expect(200)
      .expect({ result: 10 });
  });
});
