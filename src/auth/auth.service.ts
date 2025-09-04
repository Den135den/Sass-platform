import { ConflictException, Inject, Injectable } from '@nestjs/common';
import { RegisterDto } from './dto/register.dto';
import { ClientProxy } from '@nestjs/microservices';
import * as bcrypt from 'bcrypt';
import { lastValueFrom } from 'rxjs';
import { JwtService } from '@nestjs/jwt';
import { LoginrDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  getHello(): string {
    return 'Hello auth service';
  }

  constructor(
    @Inject('USER_SERVICE') private readonly client: ClientProxy,
    private readonly jwtService: JwtService,
  ) {}

  async registerUser(data: RegisterDto) {
    const existingUser: LoginrDto = await lastValueFrom(
      this.client.send('get_user_by_email', { email: data.email }),
    );

    console.log('existingUser', existingUser);

    if (existingUser) {
      throw new ConflictException('Email already exists'); // 409
    }
    const hashed = await bcrypt.hash(data.password, 10);
    const user = { email: data.email, password: hashed, role: 'user' };
    //Producer
    this.client.emit('user_created', user);
    console.log('Подія user_created відправлена в чергу users_queue');
    return { message: 'User registered', email: user.email };
  }

  async loginUser(data: RegisterDto) {
    //Producer
    const user: LoginrDto = await lastValueFrom(
      this.client.send('get_user_by_email', { email: data.email }),
    );

    if (!user) throw new Error('User not found');

    const isMatch = await bcrypt.compare(data.password, user.password);
    if (!isMatch) throw new Error('Invalid credentials');

    const accessToken = this.jwtService.sign({
      id: user.id,
      email: user.email,
      role: user.role,
    });
    return { accessToken };
  }
}
