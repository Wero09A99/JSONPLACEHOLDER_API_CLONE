import { Injectable, NotFoundException } from '@nestjs/common';
import { DatabaseService, PaginationQuery } from '../../database/database.service';
import { Photo } from '../../database/seed/photos.seed';
import { CreatePhotoDto, UpdatePhotoDto } from './dto/photos.dto';

@Injectable()
export class PhotosService {
  constructor(private readonly db: DatabaseService) {}

  findAll(query?: PaginationQuery & { albumId?: number }) {
    return this.db.findAllPhotos(query);
  }

  findOne(id: number) {
    const photo = this.db.findPhotoById(id);
    if (!photo) throw new NotFoundException(`Photo #${id} not found`);
    return photo;
  }

  create(dto: CreatePhotoDto): Photo {
    const photos = this.db['photos'] as Photo[];
    const maxId = photos.reduce((max, p) => Math.max(max, p.id), 0);
    return { id: maxId + 1, ...dto };
  }

  update(id: number, dto: UpdatePhotoDto): Photo {
    const existing = this.db.findPhotoById(id);
    if (!existing) throw new NotFoundException(`Photo #${id} not found`);
    return { ...existing, ...dto, id };
  }

  remove(id: number): void {
    const existing = this.db.findPhotoById(id);
    if (!existing) throw new NotFoundException(`Photo #${id} not found`);
  }
}
