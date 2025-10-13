import { Test, TestingModule } from '@nestjs/testing';
import { AppModule } from 'src/app.module';
import * as request from 'supertest';

describe('MathController (e2e)', () => {
  let app;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    console.log('Compiling module...');
    app = moduleFixture.createNestApplication();
    
    try {
      await app.init(); // Очікуємо, що додаток ініціалізується
      console.log('App initialized');
    } catch (err) {
      console.error('Error initializing app:', err);
    }
  });

  afterAll(async () => {
    if (app) {
      try {
        await app.close(); // Перевіряємо, чи існує app перед закриттям
        console.log('App closed');
      } catch (err) {
        console.error('Error closing app:', err);
      }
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
