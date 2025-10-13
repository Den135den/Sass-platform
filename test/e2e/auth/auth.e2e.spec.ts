import { Test, TestingModule } from '@nestjs/testing';
import { AuthModule } from 'src/auth/auth.module';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AuthService } from 'src/auth/auth.service';
import { RegisterDto } from 'src/auth/dto/register.dto';
import { UserRole } from 'src/user/entities/user.entity';

describe('Auth Test (e2e) with token stub', () => {
  let app: INestApplication;
  const registerBody: RegisterDto = {
    email: `test${Math.floor(Math.random() * 100000)}@gmail.com`,
    password: '12344556678',
    phone: '1234567890', // обов’язкове поле
    role: UserRole.USER,
  };

  beforeAll(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [AuthModule],
    })
      .overrideProvider(AuthService)
      .useValue({
        loginUser: jest.fn().mockImplementation(() => {
          return { access_token: 'FAKE_JWT_TOKEN' };
        }),
        registerUser: jest.fn().mockImplementation(() => {
          return { message: 'User registered', email: registerBody.email };
        }),
      })
      .compile();

    app = module.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('/auth/register (POST)', async () => {
    const res = await request(app.getHttpServer())
      .post('/auth/register')
      .send(registerBody)
      .expect(201);

    expect(res.body.message).toBe('User registered');
    expect(res.body.email).toBe(registerBody.email);
  });

  it('/auth/login (POST)', async () => {
    const res = await request(app.getHttpServer())
      .post('/auth/login')
      .send(registerBody)
      .expect(201);

    // Тепер токен завжди є
    expect(res.body.access_token).toBeDefined();
    expect(res.body.access_token).toBe('FAKE_JWT_TOKEN');
  });
});
