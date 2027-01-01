import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { TasksService } from './tasks.service.js';

describe('TasksService', () => {
  let service: TasksService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TasksService],
    }).compile();

    service = module.get<TasksService>(TasksService);
  });

  it('should create, find, update, and remove a task', () => {
    const created = service.create({
      title: 'Belajar NestJS Modul 9',
      description: 'Setup MVC dan Dependency Injection',
      priority: 'high',
    });

    expect(created.id).toBe(1);
    expect(created.done).toBe(false);
    expect(service.findAll()).toHaveLength(1);
    expect(service.findOne(1).title).toBe('Belajar NestJS Modul 9');

    const updated = service.update(1, { done: true });
    expect(updated.done).toBe(true);

    const removed = service.remove(1);
    expect(removed).toEqual({ deleted: true, id: 1 });
    expect(service.findAll()).toHaveLength(0);
  });

  it('should throw NotFoundException when task does not exist', () => {
    expect(() => service.findOne(999)).toThrow(NotFoundException);
  });
});
