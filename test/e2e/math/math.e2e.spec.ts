import { Test, TestingModule } from '@nestjs/testing';
import { AppModule } from 'src/app.module';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';

describe('Test AppModule (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    try {
      console.log('Compiling module...');
      const module: TestingModule = await Test.createTestingModule({
        imports: [AppModule],
      }).compile();

      app = module.createNestApplication();
      await app.init();
      console.log('✅ App initialized successfully');
    } catch (err) {
      console.error('❌ Error initializing app:', err?.message);
      console.error(err?.stack);
    }
  });

  afterAll(async () => {
    try {
      if (app) {
        await app.close();
        console.log('App closed');
      } else {
        console.error('App is undefined, cannot call app.close()');
      }
    } catch (err) {
      console.error('Error closing app:', err);
    }
  });

  it('/math?a=5&b=5 (GET)', async () => {
    if (!app) throw new Error('App is not initialized!');
    return request(app.getHttpServer())
      .get('/math?a=5&b=5')
      .expect(200)
      .expect({ result: 10 });
  });
});
