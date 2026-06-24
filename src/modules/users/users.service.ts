import { Injectable, NotFoundException } from '@nestjs/common';
import { DatabaseService, PaginationQuery } from '../../database/database.service';
import { User } from '../../database/seed/users.seed';
import { CreateUserDto, UpdateUserDto } from './dto/users.dto';

@Injectable()
export class UsersService {
  constructor(private readonly db: DatabaseService) {}

  findAll(query?: PaginationQuery) {
    return this.db.findAllUsers(query);
  }

  findOne(id: number) {
    const user = this.db.findUserById(id);
    if (!user) throw new NotFoundException(`User #${id} not found`);
    return user;
  }

  findPosts(id: number, query?: PaginationQuery) {
    if (!this.db.findUserById(id)) throw new NotFoundException(`User #${id} not found`);
    return this.db.findPostsByUserId(id, query);
  }

  findAlbums(id: number, query?: PaginationQuery) {
    if (!this.db.findUserById(id)) throw new NotFoundException(`User #${id} not found`);
    return this.db.findAlbumsByUserId(id, query);
  }

  findTodos(id: number, query?: PaginationQuery) {
    if (!this.db.findUserById(id)) throw new NotFoundException(`User #${id} not found`);
    return this.db.findTodosByUserId(id, query);
  }

  create(dto: CreateUserDto): User {
    const users = this.db['users'] as User[];
    const maxId = users.reduce((max, u) => Math.max(max, u.id), 0);
    return { id: maxId + 1, ...dto } as unknown as User;
  }

  update(id: number, dto: UpdateUserDto): User {
    const existing = this.db.findUserById(id);
    if (!existing) throw new NotFoundException(`User #${id} not found`);
    return { ...existing, ...dto, id };
  }

  remove(id: number): void {
    const existing = this.db.findUserById(id);
    if (!existing) throw new NotFoundException(`User #${id} not found`);
  }
}
