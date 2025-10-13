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
    await app.close(); // Якщо app не undefined, закриваємо
  } else {
    console.error("App не ініціалізований перед викликом 'app.close()'");
  }
});

  it('/math?a=5&b=5 (GET)', async () => {
    return request(app.getHttpServer())
      .get('/math?a=5&b=5')
      .expect(200)
      .expect({ result: 10 });
  });
});
