import { Injectable, NotFoundException } from '@nestjs/common';
import { DatabaseService, PaginationQuery } from '../../database/database.service';
import { Album } from '../../database/seed/albums.seed';
import { CreateAlbumDto, UpdateAlbumDto } from './dto/albums.dto';

@Injectable()
export class AlbumsService {
  constructor(private readonly db: DatabaseService) {}

  findAll(query?: PaginationQuery & { userId?: number }) {
    return this.db.findAllAlbums(query);
  }

  findOne(id: number) {
    const album = this.db.findAlbumById(id);
    if (!album) throw new NotFoundException(`Album #${id} not found`);
    return album;
  }

  findPhotos(id: number, query?: PaginationQuery) {
    if (!this.db.findAlbumById(id)) throw new NotFoundException(`Album #${id} not found`);
    return this.db.findPhotosByAlbumId(id, query);
  }

  create(dto: CreateAlbumDto): Album {
    const albums = this.db['albums'] as Album[];
    const maxId = albums.reduce((max, a) => Math.max(max, a.id), 0);
    return { id: maxId + 1, userId: 1, ...dto };
  }

  update(id: number, dto: UpdateAlbumDto): Album {
    const existing = this.db.findAlbumById(id);
    if (!existing) throw new NotFoundException(`Album #${id} not found`);
    return { ...existing, ...dto, id };
  }

  remove(id: number): void {
    const existing = this.db.findAlbumById(id);
    if (!existing) throw new NotFoundException(`Album #${id} not found`);
  }
}
