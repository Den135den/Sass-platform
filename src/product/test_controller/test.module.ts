import { Module } from '@nestjs/common';
import { TestController } from './test.controller';
import { ClientRabbitModule } from 'src/exchange/rabbit.module';
import { JwtModule } from '@nestjs/jwt';

@Module({
  controllers: [TestController],
  imports: [
    ClientRabbitModule,
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'default_secret',
      signOptions: { expiresIn: '300h' },
    }),
  ],
})
export class TestModule {}
