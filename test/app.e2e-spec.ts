import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../src/app.module';

describe('JSONPlaceholder Clone (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  describe('Posts', () => {
    it('GET /posts should return paginated posts', () => {
      return request(app.getHttpServer())
        .get('/posts')
        .expect(200)
        .expect((res) => {
          expect(Array.isArray(res.body)).toBe(true);
          expect(res.body.length).toBeLessThanOrEqual(10);
          expect(res.headers['x-total-count']).toBeDefined();
        });
    });

    it('GET /posts?_page=2&_limit=5 should paginate correctly', () => {
      return request(app.getHttpServer())
        .get('/posts?_page=2&_limit=5')
        .expect(200)
        .expect((res) => {
          expect(res.body.length).toBe(5);
        });
    });

    it('GET /posts?userId=1 should filter by userId', () => {
      return request(app.getHttpServer())
        .get('/posts?userId=1')
        .expect(200)
        .expect((res) => {
          expect(res.body.length).toBeGreaterThan(0);
        });
    });

    it('GET /posts/:id should return a single post', () => {
      return request(app.getHttpServer())
        .get('/posts/1')
        .expect(200)
        .expect((res) => {
          expect(res.body.id).toBe(1);
        });
    });

    it('GET /posts/:id should return 404 for non-existent post', () => {
      return request(app.getHttpServer())
        .get('/posts/99999')
        .expect(404);
    });

    it('GET /posts/:id/comments should return comments', () => {
      return request(app.getHttpServer())
        .get('/posts/1/comments')
        .expect(200)
        .expect((res) => {
          expect(Array.isArray(res.body)).toBe(true);
        });
    });

    it('POST /posts should return 201 with simulated data', () => {
      return request(app.getHttpServer())
        .post('/posts')
        .send({ userId: 1, title: 'test', body: 'test body' })
        .expect(201)
        .expect((res) => {
          expect(res.body.id).toBeDefined();
          expect(res.body.title).toBe('test');
        });
    });

    it('PUT /posts/1 should simulate update', () => {
      return request(app.getHttpServer())
        .put('/posts/1')
        .send({ userId: 1, title: 'updated', body: 'updated body' })
        .expect(200)
        .expect((res) => {
          expect(res.body.title).toBe('updated');
        });
    });
  });

  describe('Comments', () => {
    it('GET /comments should return paginated comments', () => {
      return request(app.getHttpServer())
        .get('/comments')
        .expect(200)
        .expect((res) => {
          expect(Array.isArray(res.body)).toBe(true);
        });
    });

    it('GET /comments?postId=1 should filter by postId', () => {
      return request(app.getHttpServer())
        .get('/comments?postId=1')
        .expect(200)
        .expect((res) => {
          expect(res.body.length).toBeGreaterThan(0);
        });
    });
  });

  describe('Users', () => {
    it('GET /users should return paginated users', () => {
      return request(app.getHttpServer())
        .get('/users')
        .expect(200)
        .expect((res) => {
          expect(Array.isArray(res.body)).toBe(true);
        });
    });

    it('GET /users/:id should return a user', () => {
      return request(app.getHttpServer())
        .get('/users/1')
        .expect(200)
        .expect((res) => {
          expect(res.body.id).toBe(1);
          expect(res.body.name).toBeDefined();
        });
    });

    it('GET /users/:id/posts should return user posts', () => {
      return request(app.getHttpServer())
        .get('/users/1/posts')
        .expect(200)
        .expect((res) => {
          expect(Array.isArray(res.body)).toBe(true);
        });
    });

    it('GET /users/:id/albums should return user albums', () => {
      return request(app.getHttpServer())
        .get('/users/1/albums')
        .expect(200)
        .expect((res) => {
          expect(Array.isArray(res.body)).toBe(true);
        });
    });

    it('GET /users/:id/todos should return user todos', () => {
      return request(app.getHttpServer())
        .get('/users/1/todos')
        .expect(200)
        .expect((res) => {
          expect(Array.isArray(res.body)).toBe(true);
        });
    });
  });

  describe('Albums', () => {
    it('GET /albums should return paginated albums', () => {
      return request(app.getHttpServer())
        .get('/albums')
        .expect(200)
        .expect((res) => {
          expect(Array.isArray(res.body)).toBe(true);
        });
    });

    it('GET /albums/:id/photos should return album photos', () => {
      return request(app.getHttpServer())
        .get('/albums/1/photos')
        .expect(200)
        .expect((res) => {
          expect(Array.isArray(res.body)).toBe(true);
        });
    });
  });

  describe('Photos', () => {
    it('GET /photos should return paginated photos', () => {
      return request(app.getHttpServer())
        .get('/photos')
        .expect(200)
        .expect((res) => {
          expect(Array.isArray(res.body)).toBe(true);
        });
    });
  });

  describe('Todos', () => {
    it('GET /todos should return paginated todos', () => {
      return request(app.getHttpServer())
        .get('/todos')
        .expect(200)
        .expect((res) => {
          expect(Array.isArray(res.body)).toBe(true);
        });
    });

    it('GET /todos?completed=true should filter by status', () => {
      return request(app.getHttpServer())
        .get('/todos?completed=true')
        .expect(200)
        .expect((res) => {
          expect(Array.isArray(res.body)).toBe(true);
        });
    });
  });

  describe('DELETE', () => {
    it('DELETE /posts/1 should return 200', () => {
      return request(app.getHttpServer())
        .delete('/posts/1')
        .expect(200);
    });

    it('DELETE /posts/99999 should return 404', () => {
      return request(app.getHttpServer())
        .delete('/posts/99999')
        .expect(404);
    });
  });

  describe('PATCH', () => {
    it('PATCH /posts/1 should simulate partial update', () => {
      return request(app.getHttpServer())
        .patch('/posts/1')
        .send({ title: 'patched title' })
        .expect(200)
        .expect((res) => {
          expect(res.body.title).toBe('patched title');
        });
    });
  });
});
