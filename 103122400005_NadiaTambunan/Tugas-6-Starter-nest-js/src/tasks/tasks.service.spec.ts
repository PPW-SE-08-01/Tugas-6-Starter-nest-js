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

  it('creates a task with default field values', () => {
    const created = service.create({ title: 'Pelajari arsitektur NestJS' });

    expect(created.id).toBeDefined();
    expect(created.title).toBe('Pelajari arsitektur NestJS');
    expect(created.description).toBeNull();
    expect(created.dueDate).toBeNull();
    expect(created.priority).toBe('medium');
    expect(created.done).toBe(false);
    expect(created.createdAt).toBe(created.updatedAt);
  });

  it('lists tasks and supports filtering by priority, done, and search', () => {
    const t1 = service.create({
      title: 'Setup NestJS',
      description: 'Konfigurasi modul awal',
      priority: 'high',
    });
    const t2 = service.create({
      title: 'Buat DTO Validasi',
      description: 'Tambahkan class-validator',
      priority: 'low',
    });
    service.update(t1.id, { done: true });

    expect(service.findAll()).toHaveLength(2);
    expect(service.findAll({ priority: 'high' })).toEqual([
      expect.objectContaining({ id: t1.id }),
    ]);
    expect(service.findAll({ done: false })).toEqual([
      expect.objectContaining({ id: t2.id }),
    ]);
    expect(service.findAll({ search: 'validator' })).toEqual([
      expect.objectContaining({ id: t2.id }),
    ]);
  });

  it('finds a task by id and throws NotFoundException when missing', () => {
    const created = service.create({ title: 'Uji endpoint GET' });
    expect(service.findOne(created.id).id).toBe(created.id);

    expect(() => service.findOne('id-tidak-valid')).toThrow(NotFoundException);
  });

  it('updates task fields partially without losing existing fields', () => {
    const created = service.create({
      title: 'Tugas Modul 9',
      description: 'Implementasi CRUD',
      priority: 'low',
    });

    const updated = service.update(created.id, {
      done: true,
      priority: 'high',
    });

    expect(updated.title).toBe('Tugas Modul 9');
    expect(updated.description).toBe('Implementasi CRUD');
    expect(updated.priority).toBe('high');
    expect(updated.done).toBe(true);
    expect(updated.createdAt).toBe(created.createdAt);
  });

  it('removes an existing task and throws NotFoundException afterwards', () => {
    const created = service.create({ title: 'Task sementara' });
    service.remove(created.id);

    expect(service.findAll()).toHaveLength(0);
    expect(() => service.findOne(created.id)).toThrow(NotFoundException);
  });
});
