/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) {}

  async findAll(): Promise<User[]> {
    return this.userRepo.find();
  }

  async create(data: Partial<User>): Promise<User> {
    console.log('data', data)
    const user = this.userRepo.create(data);
    return this.userRepo.save(user);
  }
  async findByEmail(email: string): Promise<User | null> {
  //   const user = await this.userRepo
  //   .createQueryBuilder('user')
  // .where('user.email = :email', { email })
  // .getOne();

  // console.log('user', user)
    const y =  await this.userRepo.findOne({ where: { email } });
    console.log('sql', y)
    return y;
  }
}
