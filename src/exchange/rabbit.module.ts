import { Module } from '@nestjs/common';
import { ClientRabbit } from './rabbot.providers';

@Module({
  providers: [ClientRabbit],
  exports: [ClientRabbit], // дозволяє інжектити в інші модулі
})
export class ClientRabbitModule {}
