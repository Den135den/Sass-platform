import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from 'src/auth/auth.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { of } from 'rxjs';
import { ClientRabbit } from 'src/exchange/rabbot.providers';
import { UserRole } from 'src/user/entities/user.entity';
import { RegisterDto } from 'src/auth/dto/register.dto';

// 🧩 Мок клієнта RabbitMQ
const mockClient = {
  send: jest.fn(),
  emit: jest.fn(),
};

// 🧩 Мок класу ClientRabbit
const mockClientRabbit = {
  getClient: jest.fn(() => mockClient),
};

// 🧩 Мок JwtService
const mockJwtService = {
  sign: jest.fn().mockReturnValue('fake_jwt_token'),
};

describe('AuthService (unit)', () => {
  let service: AuthService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: ClientRabbit,
          useValue: mockClientRabbit,
        },
        {
          provide: JwtService,
          useValue: mockJwtService,
        },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  // ✅ Тест реєстрації
  it('should register a new user', async () => {
    const userDto: RegisterDto = {
      email: 'test@test.com',
      password: '12345678',
      phone: '1234567890', // обов’язкове поле
      role: UserRole.USER,
    };

    mockClient.send.mockReturnValue(of(null)); // мок відповіді RabbitMQ

    const result = await service.registerUser(userDto);

    expect(result).toEqual({
      message: 'User registered',
      email: userDto.email,
    });

    expect(mockClient.emit).toHaveBeenCalledWith(
      'user_created',
      expect.objectContaining({
        email: userDto.email,
        role: UserRole.USER,
        password: expect.any(String),
        phone: userDto.phone,
      }),
    );

    expect(mockClient.send).toHaveBeenCalledWith('get_user_by_email', {
      email: userDto.email,
    });
  });

  // ✅ Тест логіну з JWT
  it('should return JWT token on valid login', async () => {
  const userDto = {
    email: 'test@test.com',
    password: '12345678',
  };

  const userFromDb = {
    id: 1,
    email: userDto.email,
    password: await bcrypt.hash(userDto.password, 10),
    role: 'user',
  };

  mockClient.send.mockReturnValue(of(userFromDb));

  const result = await service.loginUser(userDto);

  expect(mockJwtService.sign).toHaveBeenCalledWith({
    id: userFromDb.id,
    email: userFromDb.email,
    role: userFromDb.role,
  });

  expect(result).toEqual({ accessToken: 'fake_jwt_token' });
});

  it('should throw error if password is invalid', async () => {
    const userDto = {
      email: 'test@test.com',
      password: 'wrongpassword',
    };

    const userFromDb = {
      id: 1,
      email: userDto.email,
      password: await bcrypt.hash('12345678', 10),
      role: UserRole.USER,
    };

    mockClient.send.mockReturnValue(of(userFromDb));

    await expect(service.loginUser(userDto)).rejects.toThrow(
      'Invalid credentials',
    );
  });
});
