import { Test, TestingModule } from '@nestjs/testing';
import { TasksController } from './tasks.controller.js';
import { TasksService } from './tasks.service.js';

describe('TasksController', () => {
  let controller: TasksController;
  let service: TasksService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TasksController],
      providers: [TasksService],
    }).compile();

    controller = module.get<TasksController>(TasksController);
    service = module.get<TasksService>(TasksService);
  });

  it('should handle full CRUD workflow through injected service', () => {
    const created = controller.create({
      title: 'Kerjakan Tugas 6 PPW',
      priority: 'high',
    });

    expect(controller.findAll({})).toHaveLength(1);
    expect(controller.findOne(created.id).title).toBe('Kerjakan Tugas 6 PPW');

    const updated = controller.update(created.id, { done: true });
    expect(updated.done).toBe(true);

    controller.remove(created.id);
    expect(service.findAll()).toHaveLength(0);
  });
});
