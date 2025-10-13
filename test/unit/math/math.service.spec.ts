import { Test, TestingModule } from '@nestjs/testing';
import { AppModule } from 'src/app.module';
import * as request from 'supertest';

describe('MathController (e2e)', () => {
  let app;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init(); // Очікуємо, що додаток ініціалізується
    console.log('App initialized');
  });

  afterAll(async () => {
    if (app) {
      await app.close(); // Перевіряємо, чи існує app перед закриттям
      console.log('App closed');
    } else {
      console.error('App is undefined during afterAll');
    }
  });

  it('/math?a=5&b=5 (GET)', async () => {
    return request(app.getHttpServer())
      .get('/math?a=5&b=5')
      .expect(200)
      .expect({ result: 10 });
  });
});
