import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { CreateTaskDto } from './dto/create-task.dto.js';
import { UpdateTaskDto } from './dto/update-task.dto.js';
import { Task } from './entities/task.entity.js';

@Injectable()
export class TasksService {
  private tasks: Task[] = [];

  findAll(): Task[] {
    return [...this.tasks].sort((a, b) =>
      b.createdAt.localeCompare(a.createdAt),
    );
  }

  findOne(id: string): Task {
    const task = this.tasks.find((item) => item.id === id);

    if (!task) {
      throw new NotFoundException(`Task dengan id ${id} tidak ditemukan`);
    }

    return task;
  }

  create(dto: CreateTaskDto): Task {
    const now = new Date().toISOString();

    const task: Task = {
      id: randomUUID(),
      title: dto.title,
      description: dto.description ?? null,
      dueDate: dto.dueDate ?? null,
      priority: dto.priority ?? 'medium',
      done: false,
      createdAt: now,
      updatedAt: now,
    };

    this.tasks.push(task);
    return task;
  }

  update(id: string, dto: UpdateTaskDto): Task {
    const task = this.findOne(id);
    Object.assign(task, dto, { updatedAt: new Date().toISOString() });
    return task;
  }

  remove(id: string): void {
    const task = this.findOne(id);
    this.tasks = this.tasks.filter((item) => item.id !== task.id);
  }
}