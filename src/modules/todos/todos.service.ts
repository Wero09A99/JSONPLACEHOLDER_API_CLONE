import { Injectable, NotFoundException } from '@nestjs/common';
import { DatabaseService, PaginationQuery } from '../../database/database.service';
import { Todo } from '../../database/seed/todos.seed';
import { CreateTodoDto, UpdateTodoDto } from './dto/todos.dto';

@Injectable()
export class TodosService {
  constructor(private readonly db: DatabaseService) {}

  findAll(query?: PaginationQuery & { userId?: number; completed?: boolean }) {
    return this.db.findAllTodos(query);
  }

  findOne(id: number) {
    const todo = this.db.findTodoById(id);
    if (!todo) throw new NotFoundException(`Todo #${id} not found`);
    return todo;
  }

  create(dto: CreateTodoDto): Todo {
    const todos = this.db['todos'] as Todo[];
    const maxId = todos.reduce((max, t) => Math.max(max, t.id), 0);
    return { id: maxId + 1, userId: 1, completed: false, ...dto };
  }

  update(id: number, dto: UpdateTodoDto): Todo {
    const existing = this.db.findTodoById(id);
    if (!existing) throw new NotFoundException(`Todo #${id} not found`);
    return { ...existing, ...dto, id };
  }

  remove(id: number): void {
    const existing = this.db.findTodoById(id);
    if (!existing) throw new NotFoundException(`Todo #${id} not found`);
  }
}
