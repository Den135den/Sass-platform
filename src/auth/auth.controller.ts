import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { JwtAuthGuard } from './guards/auth.guard';
import { LoginDto } from './dto/login.dto';
import { User } from 'src/user/entities/user.entity';
import { Roles } from './decorators/roles.decorator';
import { RolesGuard } from './guards/roles.guard';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Get()
  getHello(): string {
    return this.authService.getHello();
  }

  @Post('register')
  async register(@Body() registerData: RegisterDto) {
    console.log('req', registerData);
    return await this.authService.registerUser(registerData);
  }

  @Post('login')
  async login(@Body() loginData: LoginDto) {
    console.log('req', loginData);
    return await this.authService.loginUser(loginData);
  }

  @UseGuards(JwtAuthGuard)
  @Get('profile')
  getProfile(@Req() req: Request & { user: User }) {
    const user = req.user;
    return { message: 'User profile', user: user };
  }

  @Get('all')
  @Roles('admin', 'manager') // тільки адмін або менеджер
  getAllDeals() {
    return 'All deals visible only for admin/manager';
  }

  @Get('my')
  @Roles('user', 'manager', 'admin') // всі авторизовані ролі
  getMyDeals() {
    return 'Deals visible for any logged in user';
  }
}
