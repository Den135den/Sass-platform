// src/redis/redis.service.ts
import { Injectable } from '@nestjs/common';
import Redis from 'ioredis';

@Injectable()
export class RedisService {
  private client: Redis;

  constructor() {
    this.client = new Redis({ host: '127.0.0.1', port: 6379 });
  }

  async get(key: string): Promise<string | null> {
    return this.client.get(key);
  }

  async set(key: string, value: string, expireInSec?: number): Promise<'OK' | null> {
    if (expireInSec) {
      // Використовуємо overload з TTL
      return this.client.set(key, value, 'EX', expireInSec);
    }
    return this.client.set(key, value);
  }

  async del(key: string): Promise<number> {
    return this.client.del(key);
  }
}
