import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  ClientProxy,
  ClientProxyFactory,
  RmqOptions,
  Transport,
} from '@nestjs/microservices';

@Injectable()
export class ClientRabbit {
  private client: ClientProxy;

  constructor(private readonly configService: ConfigService) {
    const rabbitUrl = this.configService.get<string>('RABBITMQ_URL');
    const queueName = this.configService.get<string>('RABBITMQ_QUEUE');

    if (!rabbitUrl) {
      throw new Error('RABBITMQ_URL is not defined in .env');
    }
    if (!queueName) {
      throw new Error('RABBITMQ_QUEUE is not defined in .env');
    }

    const options: RmqOptions = {
      transport: Transport.RMQ,
      options: {
        urls: [rabbitUrl],
        queue: queueName,
        queueOptions: { durable: true },
      },
    };

    this.client = ClientProxyFactory.create(options);
  }

  getClient(): ClientProxy {
    return this.client;
  }
}
