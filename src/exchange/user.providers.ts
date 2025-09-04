import {
  ClientProxyFactory,
  Transport,
  ClientProxy,
  RmqOptions,
} from '@nestjs/microservices';
import { ConfigService } from '@nestjs/config';

export const userServiceProvider = {
  provide: 'USER_SERVICE',
  useFactory: (configService: ConfigService): ClientProxy => {
    const rabbitUrl = configService.get<string>('RABBITMQ_URL');
    const queueName = configService.get<string>('RABBITMQ_QUEUE');

    if (!rabbitUrl) throw new Error('RABBITMQ_URL is not defined in .env');
    if (!queueName) throw new Error('RABBITMQ_QUEUE is not defined in .env');

    const options: RmqOptions = {
      transport: Transport.RMQ,
      options: {
        urls: [rabbitUrl],
        queue: queueName,
        queueOptions: { durable: true },
      },
    };

    return ClientProxyFactory.create(options);
  },
  inject: [ConfigService],
};
