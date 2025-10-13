import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from 'src/auth/auth.controller';
import { AuthService } from 'src/auth/auth.service';
import { RegisterDto } from 'src/auth/dto/register.dto';
import { UserRole } from 'src/user/entities/user.entity';

describe('AuthController test', () => {
  let controller: AuthController;
  let service: AuthService;
  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        {
          provide: AuthService,
          useValue: {
            registerUser: jest.fn(),
            loginUser: jest.fn(),
          },
        },
      ],
    }).compile();
    controller = module.get<AuthController>(AuthController);
    service = module.get<AuthService>(AuthService);
  });

  it('should call service.add with params', () => {
    expect(controller).toBeDefined();
  });

  it('get result from service register', async () => {
    const dto = {
      email: 'test@test.com',
      password: '12345678',
      phone: '1234567890',   // обов’язкове поле
    role: UserRole.USER,
    };

    const result = { message: 'User registered', email: dto.email };

    jest.spyOn(service, 'registerUser').mockResolvedValue(result);

    const response = await controller.register(dto);

    expect(service.registerUser).toHaveBeenCalledWith(dto);
    expect(response).toEqual(result);
  });

  it('get result from service login', async () => {
    const dto: RegisterDto = {
      email: 'test@test.com',
      password: '12345678',
      phone: '1234567890', // обов’язкове поле
      role: UserRole.USER,
    };

    const result = { accessToken: 'mocked-jwt-token' };

    jest.spyOn(service, 'loginUser').mockResolvedValue(result);

    const response = await controller.login(dto);

    expect(service.loginUser).toHaveBeenCalledWith(dto);
    expect(response).toEqual(result);
  });
});
