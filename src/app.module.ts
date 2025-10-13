import { MiddlewareConsumer, Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { DatabaseModule } from './db/database.module';
import { HttpLoggerMiddleware } from './middleware/middleware.loggin';
import { LoggerModule } from './logger/logger.module';
import { TaskModule } from './task/task.module';
import { CrmModule } from './product/crm/crm.module';
import { DealModule } from './product/deal/deal.module';
import { TestModule } from './product/test_controller/test.module';
import { InterectionModule } from './product/interection/interection.module';
import { OrderModule } from './product/order/order/order.module';
import { PaymentModule } from './product/payment/payment/payment.module';
import { ConfigModule } from '@nestjs/config';
//import { RedisModule } from './redis/redis.module';
@Module({
  imports: [
    AuthModule,
    UserModule,
    CrmModule,
    DealModule,
    InterectionModule,
    TestModule,
    DatabaseModule,
    LoggerModule,
    TaskModule,
    OrderModule,
    PaymentModule,
    ConfigModule.forRoot({
      isGlobal: true, // робимо глобальним, щоб не імпортувати в кожен модуль
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(HttpLoggerMiddleware).forRoutes('*');
  }
}
