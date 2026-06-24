import { Injectable, NotFoundException } from '@nestjs/common';
import { DatabaseService, PaginationQuery } from '../../database/database.service';
import { Comment } from '../../database/seed/comments.seed';
import { CreateCommentDto, UpdateCommentDto } from './dto/comments.dto';

@Injectable()
export class CommentsService {
  constructor(private readonly db: DatabaseService) {}

  findAll(query?: PaginationQuery & { postId?: number }) {
    return this.db.findAllComments(query);
  }

  findOne(id: number) {
    const comment = this.db.findCommentById(id);
    if (!comment) throw new NotFoundException(`Comment #${id} not found`);
    return comment;
  }

  create(dto: CreateCommentDto): Comment {
    const comments = this.db['comments'] as Comment[];
    const maxId = comments.reduce((max, c) => Math.max(max, c.id), 0);
    return { id: maxId + 1, ...dto };
  }

  update(id: number, dto: UpdateCommentDto): Comment {
    const existing = this.db.findCommentById(id);
    if (!existing) throw new NotFoundException(`Comment #${id} not found`);
    return { ...existing, ...dto, id };
  }

  remove(id: number): void {
    const existing = this.db.findCommentById(id);
    if (!existing) throw new NotFoundException(`Comment #${id} not found`);
  }
}
