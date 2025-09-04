import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import { TaskService } from './task.service';
import { TaskDto } from './dto/task.dto';
import { JwtAuthGuard } from 'src/auth/guards/auth.guard';
import { UpdateTaskDto } from './dto/updateTask.dto';

@Controller('tasks')
export class TaskController {
  constructor(private readonly tasksService: TaskService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  async sendTask(@Body() bodyTasks: TaskDto) {
    console.log('req', bodyTasks);
    return await this.tasksService.create(bodyTasks);
  }

  @UseGuards(JwtAuthGuard)
  @Get()
  async getTask(): Promise<TaskDto[]> {
    return await this.tasksService.findAll();
  }

  @UseGuards(JwtAuthGuard)
  @Get(':id')
  async getOneTask(@Param('id', ParseIntPipe) id: number) {
    return await this.tasksService.findOne(id);
  }

  @UseGuards(JwtAuthGuard)
  @Put(':id')
  async updateTask(
    @Param('id', ParseIntPipe) id: number,
    @Body() bodyTasks: UpdateTaskDto,
  ) {
    return await this.tasksService.update(id, bodyTasks);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  async delete(@Param('id', ParseIntPipe) id: number) {
    await this.tasksService.delete(id);
    return `Delete tasks from ${id}`;
  }
}
