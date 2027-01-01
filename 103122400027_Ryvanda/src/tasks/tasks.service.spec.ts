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

  it('creates a task with default priority and done=false', () => {
    const created = service.create({ title: 'Tugas NestJS' });
    expect(created.id).toBeDefined();
    expect(created.title).toBe('Tugas NestJS');
    expect(created.description).toBeNull();
    expect(created.dueDate).toBeNull();
    expect(created.priority).toBe('medium');
    expect(created.done).toBe(false);
    expect(created.createdAt).toBeDefined();
    expect(created.updatedAt).toBeDefined();
  });

  it('returns all tasks sorted by createdAt descending', async () => {
    const first = service.create({ title: 'Task 1' });
    await new Promise((resolve) => setTimeout(resolve, 10));
    const second = service.create({ title: 'Task 2', priority: 'high' });

    const all = service.findAll();
    expect(all).toHaveLength(2);
    expect(all[0].id).toBe(second.id);
    expect(all[1].id).toBe(first.id);
  });

  it('finds one task by id and throws NotFoundException when missing', () => {
    const created = service.create({ title: 'Cari saya' });
    expect(service.findOne(created.id).title).toBe('Cari saya');
    expect(() => service.findOne('tidak-ada')).toThrow(NotFoundException);
  });

  it('updates an existing task and throws NotFoundException when missing', () => {
    const created = service.create({ title: 'Awal', priority: 'low' });
    const updated = service.update(created.id, {
      done: true,
      priority: 'high',
    });

    expect(updated.done).toBe(true);
    expect(updated.priority).toBe('high');
    expect(updated.title).toBe('Awal');
    expect(() => service.update('tidak-ada', { done: true })).toThrow(
      NotFoundException,
    );
  });

  it('removes an existing task and throws NotFoundException when missing', () => {
    const created = service.create({ title: 'Hapus saya' });
    service.remove(created.id);
    expect(service.findAll()).toHaveLength(0);
    expect(() => service.remove('tidak-ada')).toThrow(NotFoundException);
  });
});
