import { Injectable, OnModuleInit } from '@nestjs/common';
import { usersSeed, User } from './seed/users.seed';
import { postsSeed, Post } from './seed/posts.seed';
import { commentsSeed, Comment } from './seed/comments.seed';
import { albumsSeed, Album } from './seed/albums.seed';
import { photosSeed, Photo } from './seed/photos.seed';
import { todosSeed, Todo } from './seed/todos.seed';

export interface PaginationQuery {
  _page?: number;
  _limit?: number;
  _sort?: string;
  _order?: 'asc' | 'desc';
}

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

@Injectable()
export class DatabaseService implements OnModuleInit {
  private users: User[] = [];
  private posts: Post[] = [];
  private comments: Comment[] = [];
  private albums: Album[] = [];
  private photos: Photo[] = [];
  private todos: Todo[] = [];

  onModuleInit() {
    this.users = [...usersSeed];
    this.posts = [...postsSeed];
    this.comments = [...commentsSeed];
    this.albums = [...albumsSeed];
    this.photos = [...photosSeed];
    this.todos = [...todosSeed];
  }

  findAllUsers(query?: PaginationQuery): PaginatedResult<User> {
    return this.paginate(this.users, query);
  }

  findUserById(id: number): User | undefined {
    return this.users.find((u) => u.id === id);
  }

  findPostsByUserId(userId: number, query?: PaginationQuery): PaginatedResult<Post> {
    const userPosts = this.posts.filter((p) => p.userId === userId);
    return this.paginate(userPosts, query);
  }

  findAllPosts(query?: PaginationQuery & { userId?: number; title_like?: string }): PaginatedResult<Post> {
    let result = [...this.posts];
    if (query?.userId) {
      result = result.filter((p) => p.userId === query.userId);
    }
    if (query?.title_like) {
      const lower = query.title_like.toLowerCase();
      result = result.filter((p) => p.title.toLowerCase().includes(lower));
    }
    return this.paginate(result, query);
  }

  findPostById(id: number): Post | undefined {
    return this.posts.find((p) => p.id === id);
  }

  findCommentsByPostId(postId: number, query?: PaginationQuery): PaginatedResult<Comment> {
    const postComments = this.comments.filter((c) => c.postId === postId);
    return this.paginate(postComments, query);
  }

  findAllComments(query?: PaginationQuery & { postId?: number }): PaginatedResult<Comment> {
    let result = [...this.comments];
    if (query?.postId) {
      result = result.filter((c) => c.postId === query.postId);
    }
    return this.paginate(result, query);
  }

  findCommentById(id: number): Comment | undefined {
    return this.comments.find((c) => c.id === id);
  }

  findAllAlbums(query?: PaginationQuery & { userId?: number }): PaginatedResult<Album> {
    let result = [...this.albums];
    if (query?.userId) {
      result = result.filter((a) => a.userId === query.userId);
    }
    return this.paginate(result, query);
  }

  findAlbumById(id: number): Album | undefined {
    return this.albums.find((a) => a.id === id);
  }

  findAlbumsByUserId(userId: number, query?: PaginationQuery): PaginatedResult<Album> {
    const userAlbums = this.albums.filter((a) => a.userId === userId);
    return this.paginate(userAlbums, query);
  }

  findPhotosByAlbumId(albumId: number, query?: PaginationQuery): PaginatedResult<Photo> {
    const albumPhotos = this.photos.filter((p) => p.albumId === albumId);
    return this.paginate(albumPhotos, query);
  }

  findAllPhotos(query?: PaginationQuery & { albumId?: number }): PaginatedResult<Photo> {
    let result = [...this.photos];
    if (query?.albumId) {
      result = result.filter((p) => p.albumId === query.albumId);
    }
    return this.paginate(result, query);
  }

  findPhotoById(id: number): Photo | undefined {
    return this.photos.find((p) => p.id === id);
  }

  findAllTodos(query?: PaginationQuery & { userId?: number; completed?: boolean }): PaginatedResult<Todo> {
    let result = [...this.todos];
    if (query?.userId) {
      result = result.filter((t) => t.userId === query.userId);
    }
    if (query?.completed !== undefined) {
      result = result.filter((t) => t.completed === query.completed);
    }
    return this.paginate(result, query);
  }

  findTodoById(id: number): Todo | undefined {
    return this.todos.find((t) => t.id === id);
  }

  findTodosByUserId(userId: number, query?: PaginationQuery): PaginatedResult<Todo> {
    const userTodos = this.todos.filter((t) => t.userId === userId);
    return this.paginate(userTodos, query);
  }

  private paginate<T>(data: T[], query?: PaginationQuery): PaginatedResult<T> {
    let page = query?._page ?? 1;
    let limit = query?._limit ?? 10;

    let sorted = [...data];
    if (query?._sort) {
      const key = query._sort as keyof T;
      sorted.sort((a, b) => {
        const aVal = a[key];
        const bVal = b[key];
        if (aVal < bVal) return query._order === 'desc' ? 1 : -1;
        if (aVal > bVal) return query._order === 'desc' ? -1 : 1;
        return 0;
      });
    }

    const total = sorted.length;
    const start = (page - 1) * limit;
    const paginated = sorted.slice(start, start + limit);

    return { data: paginated, total, page, limit };
  }
}
