import { Injectable, NotFoundException } from '@nestjs/common';
import { Task } from './entities/task.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UpdateTaskDto } from './dto/updateTask.dto';

@Injectable()
export class TaskService {
  constructor(
    @InjectRepository(Task)
    private readonly userRepo: Repository<Task>,
  ) {}

  async create(data: Partial<Task>): Promise<Task> {
    const user = this.userRepo.create(data);
    return await this.userRepo.save(user);
  }

  async findAll(): Promise<Task[]> {
    const tasks = await this.userRepo.find();
    if (!tasks) {
      return [];
    }
    return tasks;
  }

  async findOne(id: number): Promise<Task | null> {
    const task = await this.userRepo.findOne({ where: { id } });
    if (!task) {
      throw new NotFoundException('Not found tasks');
    }
    return task;
  }

  async update(id: number, data: UpdateTaskDto): Promise<Task> {
    const task = await this.userRepo.findOne({ where: { id } });
    if (task) {
      Object.assign(task, data);
      return await this.userRepo.save(task);
    } else {
      throw new NotFoundException('Not found tasks');
    }
  }

  async delete(id: number) {
    const task = await this.userRepo.findOne({ where: { id } });
    if (!task) {
      throw new NotFoundException('Not found task');
    }
    await this.userRepo.remove(task);
  }
}
