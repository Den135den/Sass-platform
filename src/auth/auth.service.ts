import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { RegisterDto } from './dto/register.dto';
import { ClientProxy } from '@nestjs/microservices';
import * as bcrypt from 'bcrypt';
import { lastValueFrom } from 'rxjs';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto';
import { ClientRabbit } from 'src/exchange/rabbot.providers';

@Injectable()
export class AuthService {
  getHello(): string {
    return 'Hello auth service';
  }
  protected client: ClientProxy;

  constructor(
    private readonly userServiceClient: ClientRabbit,
    private readonly jwtService: JwtService,
  ) {
    this.client = this.userServiceClient.getClient();
  }

  async registerUser(data: RegisterDto) {
    const existingUser: LoginDto = await lastValueFrom(
      this.client.send('get_user_by_email', { email: data.email }),
    );

    console.log('existingUser', existingUser);

    if (existingUser) {
      throw new ConflictException('Email already exists'); // 409
    }
    const hashed = await bcrypt.hash(data.password, 10);
    const user = {
      email: data.email,
      password: hashed,
      role: data.role,
      phone: data.phone,
    };
    //Producer
    this.client.emit('user_created', user);
    console.log('Подія user_created відправлена в чергу users_queue');
    return { message: 'User registered', email: user.email };
  }

  async loginUser(data: LoginDto) {
    // Отримуємо користувача через RabbitMQ
    const user: LoginDto = await lastValueFrom(
      this.client.send('get_user_by_email', { email: data.email }),
    );

    if (!user) throw new UnauthorizedException('User not found');

    // Перевіряємо пароль
    const isMatch = await bcrypt.compare(data.password, user.password);
    if (!isMatch) throw new UnauthorizedException('Invalid credentials');

    // Генеруємо JWT
    const accessToken = this.jwtService.sign({
      id: user.id ?? 0,
      email: user.email,
      role: user.role ?? 'user',
    });

    return { accessToken };
  }
}
