import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { Test, TestingModule } from '@nestjs/testing';
import { TypeOrmModule } from '@nestjs/typeorm';
import { of } from 'rxjs';
import { AuthService } from 'src/auth/auth.service';
import { User } from 'src/user/entities/user.entity';
import { UserModule } from 'src/user/user.module';
import { DataSource } from 'typeorm';
import * as bcrypt from 'bcrypt';
//import { ConflictException } from '@nestjs/common';

describe('Auth test', () => {
  let service: AuthService;
  let dataSource: DataSource;

  const clientMock = {
    send: jest.fn(),
    emit: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [
        ConfigModule.forRoot({ isGlobal: true }),
        TypeOrmModule.forRootAsync({
          imports: [ConfigModule],
          inject: [ConfigService],
          useFactory: (configService: ConfigService) => ({
            type: 'postgres',
            host: configService.get<string>('DB_HOST'),
            port: configService.get<number>('DB_PORT'),
            username: configService.get<string>('DB_USER'),
            password: configService.get<string>('DB_PASSWORD'),
            database: configService.get<string>('DB_DATABASE'),
            autoLoadEntities: true,
            synchronize: true,
            logging: false,
          }),
        }),
        TypeOrmModule.forFeature([User]),
        UserModule,
        PassportModule.register({ defaultStrategy: 'jwt' }),
        JwtModule.registerAsync({
          imports: [ConfigModule],
          inject: [ConfigService],
          useFactory: (configService: ConfigService) => ({
            secret: configService.get<string>('JWT_SECRET'),
            signOptions: {
              expiresIn: configService.get<string>('JWT_EXPIRES_IN'),
            },
          }),
        }),
      ],
      providers: [
        AuthService,
        { provide: 'USER_SERVICE', useValue: clientMock },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
    dataSource = module.get<DataSource>(DataSource);

    if (!dataSource.isInitialized) {
      await dataSource.initialize();
    }

    // Очищуємо таблицю перед кожним тестом
    await dataSource.getRepository(User).clear();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should register a new user', async () => {
    const userDto = {
      email: 'test@test.com',
      password: '12345678',
      role: 'user',
    };

    clientMock.send.mockReturnValue(of(null));

    const result = await service.registerUser(userDto);

    expect(result).toEqual({
      message: 'User registered',
      email: userDto.email,
    });

    expect(clientMock.emit).toHaveBeenCalledWith(
      'user_created',
      expect.objectContaining({
        email: userDto.email,
        role: 'user',
        password: expect.any(String),
      }),
    );

    expect(clientMock.send).toHaveBeenCalledWith('get_user_by_email', {
      email: userDto.email,
    });
  });

  it('should throw error if password is invalid', async () => {
    const userDto = {
      email: 'test@test.com',
      password: 'wrongpassword',
    };

    const userFromDb = {
      id: 1,
      email: 'test@test.com',
      password: await bcrypt.hash('12345678', 10),
      role: 'user',
    };

    clientMock.send.mockReturnValue(of(userFromDb));

    await expect(service.loginUser(userDto)).rejects.toThrow(
      'Invalid credentials',
    );
  });
});
