import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { AppModule } from '../src/app.module.js';
import { HttpExceptionFilter } from '../src/common/filters/http-exception.filter.js';

describe('Task Manager API (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.enableCors({ origin: 'http://localhost:5173' });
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

  it('GET / returns Hello World!', () => {
    return request(app.getHttpServer())
      .get('/')
      .expect(200)
      .expect('Hello World!');
  });

  it('performs full CRUD lifecycle on /tasks', async () => {
    const createRes = await request(app.getHttpServer())
      .post('/tasks')
      .send({
        title: 'Belajar NestJS Dasar',
        description: 'Implementasi Modul 9',
        priority: 'high',
      })
      .expect(201);

    const created = createRes.body as {
      id: string;
      title: string;
      done: boolean;
      priority: string;
    };
    expect(created.id).toBeDefined();
    expect(created.title).toBe('Belajar NestJS Dasar');
    expect(created.priority).toBe('high');
    expect(created.done).toBe(false);

    const listRes = await request(app.getHttpServer())
      .get('/tasks')
      .expect(200);
    expect(listRes.body).toHaveLength(1);

    await request(app.getHttpServer())
      .get(`/tasks/${created.id}`)
      .expect(200)
      .expect((res) => {
        expect((res.body as { id: string }).id).toBe(created.id);
      });

    const patchRes = await request(app.getHttpServer())
      .patch(`/tasks/${created.id}`)
      .send({ done: true })
      .expect(200);
    expect((patchRes.body as { done: boolean }).done).toBe(true);

    await request(app.getHttpServer())
      .delete(`/tasks/${created.id}`)
      .expect(204);

    await request(app.getHttpServer())
      .get(`/tasks/${created.id}`)
      .expect(404);
  });

  it('rejects empty title and non-whitelisted fields with 400', async () => {
    const emptyRes = await request(app.getHttpServer())
      .post('/tasks')
      .send({ title: '' })
      .expect(400);
    expect(emptyRes.body).toMatchObject({
      statusCode: 400,
      path: '/tasks',
    });
    expect(emptyRes.body).toHaveProperty('timestamp');

    const extraRes = await request(app.getHttpServer())
      .post('/tasks')
      .send({ title: 'Valid', extraField: 'nope' })
      .expect(400);
    expect(extraRes.body).toMatchObject({
      statusCode: 400,
      path: '/tasks',
    });
  });

  it('returns standardized 404 payload for missing task', async () => {
    const res = await request(app.getHttpServer())
      .get('/tasks/tidak-ada')
      .expect(404);
    expect(res.body).toMatchObject({
      statusCode: 404,
      path: '/tasks/tidak-ada',
    });
    expect(res.body).toHaveProperty('timestamp');
    expect(res.body).toHaveProperty('message');
  });
});
