import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { AppModule } from '../src/app.module.js';
import { HttpExceptionFilter } from '../src/common/filters/http-exception.filter.js';

describe('Tasks API (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.enableCors({
      origin: 'http://localhost:5173',
      methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
    });
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );
    app.useGlobalFilters(new HttpExceptionFilter());
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('GET / returns Hello World! and CORS header for allowed origin', async () => {
    const res = await request(app.getHttpServer())
      .get('/')
      .set('Origin', 'http://localhost:5173')
      .expect(200);

    expect(res.text).toBe('Hello World!');
    expect(res.headers['access-control-allow-origin']).toBe(
      'http://localhost:5173',
    );
  });

  it('executes full CRUD flow on /tasks', async () => {
    const createRes = await request(app.getHttpServer())
      .post('/tasks')
      .send({
        title: 'Belajar NestJS Modul 9',
        description: 'Membangun REST API dengan struktur MVC',
        dueDate: '2026-12-20T17:00:00.000Z',
        priority: 'high',
      })
      .expect(201);

    const taskId = createRes.body.id as string;
    expect(taskId).toBeDefined();
    expect(createRes.body.done).toBe(false);

    const listRes = await request(app.getHttpServer())
      .get('/tasks?priority=high&done=false')
      .expect(200);
    expect(listRes.body).toHaveLength(1);
    expect(listRes.body[0].id).toBe(taskId);

    const detailRes = await request(app.getHttpServer())
      .get(`/tasks/${taskId}`)
      .expect(200);
    expect(detailRes.body.title).toBe('Belajar NestJS Modul 9');

    const patchRes = await request(app.getHttpServer())
      .patch(`/tasks/${taskId}`)
      .send({ done: true })
      .expect(200);
    expect(patchRes.body.done).toBe(true);

    await request(app.getHttpServer()).delete(`/tasks/${taskId}`).expect(204);

    const notFoundRes = await request(app.getHttpServer())
      .get(`/tasks/${taskId}`)
      .expect(404);
    expect(notFoundRes.body).toEqual(
      expect.objectContaining({
        statusCode: 404,
        path: `/tasks/${taskId}`,
        method: 'GET',
      }),
    );
  });

  it('rejects invalid payloads and unknown properties with 400 Bad Request', async () => {
    const emptyTitleRes = await request(app.getHttpServer())
      .post('/tasks')
      .send({ title: '   ' })
      .expect(400);

    expect(emptyTitleRes.body.statusCode).toBe(400);
    expect(emptyTitleRes.body.path).toBe('/tasks');

    const unknownFieldRes = await request(app.getHttpServer())
      .post('/tasks')
      .send({ title: 'Valid', extraField: 'tidak-diizinkan' })
      .expect(400);

    expect(unknownFieldRes.body.statusCode).toBe(400);
  });
});
