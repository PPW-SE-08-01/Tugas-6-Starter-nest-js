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

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create, find, update, and remove a task', () => {
    const created = service.create({
      title: 'Belajar NestJS',
      priority: 'high',
    });

    expect(created.id).toBeDefined();
    expect(created.title).toBe('Belajar NestJS');
    expect(created.priority).toBe('high');
    expect(created.done).toBe(false);
    expect(created.description).toBeNull();
    expect(created.dueDate).toBeNull();

    expect(service.findAll()).toHaveLength(1);
    expect(service.findOne(created.id)).toEqual(created);

    const updated = service.update(created.id, { done: true });
    expect(updated.done).toBe(true);

    service.remove(created.id);
    expect(service.findAll()).toHaveLength(0);
  });

  it('should throw NotFoundException when task is not found', () => {
    expect(() => service.findOne('tidak-ada')).toThrow(NotFoundException);
  });
});
