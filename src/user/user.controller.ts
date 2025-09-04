import { Controller } from '@nestjs/common';
import { UserService } from './user.service';
import { EventPattern, Payload } from '@nestjs/microservices';
import { RegisterDto } from 'src/auth/dto/register.dto';

@Controller()
export class UserController {
  constructor(private readonly userService: UserService) {}

  @EventPattern('user_created')
  async userCreated(@Payload() data: RegisterDto) {
    console.log('Oтримано повідомлення', data);
    await this.userService.create(data);
  }

  @EventPattern('get_user_by_email')
  async userLogin(@Payload() data: RegisterDto) {
    console.log('Повідомлення', data);
    const user = await this.userService.findByEmail(data.email);
    return user;
  }
}
