import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Interection } from './entities/interection.entity';

@Injectable()
export class InterectionService {
  constructor(
    @InjectRepository(Interection)
    private readonly userRepo: Repository<Interection>,
  ) {}

  async createInterection(dto: any) {
    return await this.userRepo.save(dto);
  }

  // async getDeals(id: number) {
  //   console.log('client',  id)
  //   if (id) {
  //     return await this.userRepo.findOne(
  //       {where: {id}, relations: ['client']}
  //     )
  //   }
  //   return this.userRepo.find({ relations: ['client'] });
  // }

  // async getAllDeals(){
  //   return await this.userRepo.find({ relations: ['client'] })
  // }
}
// { where: { client: { id: clientId } }, relations: ['client'] }
