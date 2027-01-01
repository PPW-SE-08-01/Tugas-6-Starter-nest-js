import { Test, TestingModule } from '@nestjs/testing';
import { TasksController } from './tasks.controller.js';
import { TasksService } from './tasks.service.js';

describe('TasksController', () => {
  let controller: TasksController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TasksController],
      providers: [TasksService],
    }).compile();

    controller = module.get<TasksController>(TasksController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('delegates CRUD operations to TasksService', () => {
    const created = controller.create({
      title: 'Controller Test',
      priority: 'high',
    });
    expect(controller.findAll()).toHaveLength(1);
    expect(controller.findOne(created.id).id).toBe(created.id);

    const updated = controller.update(created.id, { done: true });
    expect(updated.done).toBe(true);

    controller.remove(created.id);
    expect(controller.findAll()).toHaveLength(0);
  });
});
