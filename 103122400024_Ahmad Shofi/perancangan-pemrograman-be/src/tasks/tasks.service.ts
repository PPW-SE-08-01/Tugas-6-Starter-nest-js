import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { Task } from './entities/task.entity';

@Injectable()
export class TasksService {
  private tasks: Task[] = [
    {
      id: 1,
      title: 'Setup proyek NestJS',
      description: 'Inisialisasi module, controller, dan service tasks',
      priority: 'high',
      done: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ];
  private nextId = 2;

  findAll(): Task[] {
    return this.tasks;
  }

  findOne(id: number): Task {
    const task = this.tasks.find((item) => item.id === id);
    if (!task) {
      throw new NotFoundException(`Task dengan id ${id} tidak ditemukan.`);
    }
    return task;
  }

  create(createTaskDto: CreateTaskDto): Task {
    const now = new Date();
    const newTask: Task = {
      id: this.nextId++,
      title: createTaskDto.title,
      description: createTaskDto.description,
      dueDate: createTaskDto.dueDate,
      priority: createTaskDto.priority ?? 'medium',
      done: createTaskDto.done ?? false,
      createdAt: now,
      updatedAt: now,
    };
    this.tasks.push(newTask);
    return newTask;
  }

  update(id: number, updateTaskDto: UpdateTaskDto): Task {
    const task = this.findOne(id);
    Object.assign(task, updateTaskDto, { updatedAt: new Date() });
    return task;
  }

  remove(id: number): { deleted: boolean; id: number } {
    const index = this.tasks.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new NotFoundException(`Task dengan id ${id} tidak ditemukan.`);
    }
    this.tasks.splice(index, 1);
    return { deleted: true, id };
  }
}