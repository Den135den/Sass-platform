import { Test, TestingModule } from '@nestjs/testing';
import { AppModule } from 'src/app.module';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';

describe('Test AppModule (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    try {
      const module: TestingModule = await Test.createTestingModule({
        imports: [AppModule],
      }).compile();

      app = module.createNestApplication();
      await app.init(); // Очікуємо, що додаток ініціалізується
    } catch (err) {
      console.error('Error initializing app:', err);
    }
  });

  afterAll(async () => {
    try {
      if (app) {
        await app.close(); // Якщо app не undefined, закриваємо
      } else {
        console.error('App is undefined, cannot call app.close()');
      }
    } catch (err) {
      console.error('Error closing app:', err);
    }
  });

  it('/math?a=5&b=5 (GET)', () => {
    return request(app.getHttpServer())
      .get('/math?a=5&b=5')
      .expect(200)
      .expect({ result: 10 });
  });
});
