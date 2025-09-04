import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { JwtAuthGuard } from './guards/auth.guard';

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
  async login(@Body() loginData: RegisterDto) {
    console.log('req', loginData);
    return await this.authService.loginUser(loginData);
  }

  @UseGuards(JwtAuthGuard)
  @Get('profile')
  getProfile(@Req() req) {
    return { message: 'User profile', user: req.user };
  }
}
