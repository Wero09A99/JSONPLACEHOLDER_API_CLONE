import { Injectable, NotFoundException } from '@nestjs/common';
import { DatabaseService, PaginationQuery } from '../../database/database.service';
import { Post } from '../../database/seed/posts.seed';
import { CreatePostDto, UpdatePostDto } from './dto/posts.dto';

@Injectable()
export class PostsService {
  constructor(private readonly db: DatabaseService) {}

  findAll(query?: PaginationQuery & { userId?: number; title_like?: string }) {
    return this.db.findAllPosts(query);
  }

  findOne(id: number) {
    const post = this.db.findPostById(id);
    if (!post) throw new NotFoundException(`Post #${id} not found`);
    return post;
  }

  findComments(id: number, query?: PaginationQuery) {
    const post = this.db.findPostById(id);
    if (!post) throw new NotFoundException(`Post #${id} not found`);
    return this.db.findCommentsByPostId(id, query);
  }

  create(dto: CreatePostDto): Post {
    const posts = this.db['posts'] as Post[];
    const maxId = posts.reduce((max, p) => Math.max(max, p.id), 0);
    const newPost: Post = { id: maxId + 1, ...dto };
    return newPost;
  }

  update(id: number, dto: UpdatePostDto): Post {
    const existing = this.db.findPostById(id);
    if (!existing) throw new NotFoundException(`Post #${id} not found`);
    return { ...existing, ...dto, id };
  }

  remove(id: number): void {
    const existing = this.db.findPostById(id);
    if (!existing) throw new NotFoundException(`Post #${id} not found`);
  }
}
