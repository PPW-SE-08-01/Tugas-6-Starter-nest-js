import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { CreateTaskDto } from './dto/create-task.dto.js';
import { ListTasksQueryDto } from './dto/list-tasks-query.dto.js';
import { UpdateTaskDto } from './dto/update-task.dto.js';
import { Task } from './entities/task.entity.js';

@Injectable()
export class TasksService {
  private readonly store = new Map<string, Task>();

  findAll(query?: ListTasksQueryDto): Task[] {
    let items = Array.from(this.store.values());

    if (query?.priority !== undefined) {
      items = items.filter((item) => item.priority === query.priority);
    }

    if (query?.done !== undefined) {
      items = items.filter((item) => item.done === query.done);
    }

    if (query?.search) {
      const keyword = query.search.toLowerCase();
      items = items.filter((item) => {
        const titleMatch = item.title.toLowerCase().includes(keyword);
        const descMatch = item.description?.toLowerCase().includes(keyword) ?? false;
        return titleMatch || descMatch;
      });
    }

    return items.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  findOne(id: string): Task {
    const existing = this.store.get(id);
    if (!existing) {
      throw new NotFoundException(`Task dengan ID "${id}" tidak ditemukan`);
    }
    return existing;
  }

  create(dto: CreateTaskDto): Task {
    const timestamp = new Date().toISOString();
    const newTask = new Task({
      id: randomUUID(),
      title: dto.title,
      description: dto.description ?? null,
      dueDate: dto.dueDate ?? null,
      priority: dto.priority ?? 'medium',
      done: false,
      createdAt: timestamp,
      updatedAt: timestamp,
    });

    this.store.set(newTask.id, newTask);
    return newTask;
  }

  update(id: string, dto: UpdateTaskDto): Task {
    const current = this.findOne(id);
    const updatedTask = new Task({
      id: current.id,
      title: dto.title ?? current.title,
      description:
        dto.description !== undefined ? dto.description : current.description,
      dueDate: dto.dueDate !== undefined ? dto.dueDate : current.dueDate,
      priority: dto.priority ?? current.priority,
      done: dto.done ?? current.done,
      createdAt: current.createdAt,
      updatedAt: new Date().toISOString(),
    });

    this.store.set(id, updatedTask);
    return updatedTask;
  }

  remove(id: string): void {
    this.findOne(id);
    this.store.delete(id);
  }
}
