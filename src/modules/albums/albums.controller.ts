import {
  Controller,
  Get,
  Post,
  Put,
  Patch,
  Delete,
  Param,
  Query,
  Body,
  ParseIntPipe,
  UseInterceptors,
  HttpCode,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { AlbumsService } from './albums.service';
import { Pagination } from '../../common/decorators/pagination.decorator';
import { PaginationInterceptor } from '../../common/interceptors/pagination.interceptor';
import { CreateAlbumDto, UpdateAlbumDto } from './dto/albums.dto';

@ApiTags('Albums')
@Controller('albums')
@UseInterceptors(PaginationInterceptor)
export class AlbumsController {
  constructor(private readonly albumsService: AlbumsService) {}

  @Get()
  @ApiOperation({ summary: 'Get all albums' })
  @ApiQuery({ name: 'userId', required: false, type: Number })
  @ApiQuery({ name: '_page', required: false, type: Number })
  @ApiQuery({ name: '_limit', required: false, type: Number })
  @ApiQuery({ name: '_sort', required: false, type: String })
  @ApiQuery({ name: '_order', required: false, enum: ['asc', 'desc'] })
  findAll(@Pagination() pagination, @Query('userId') userId?: number) {
    return this.albumsService.findAll({ ...pagination, userId: userId ? +userId : undefined });
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get an album by ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.albumsService.findOne(id);
  }

  @Get(':id/photos')
  @ApiOperation({ summary: 'Get photos for an album' })
  @ApiQuery({ name: '_page', required: false, type: Number })
  @ApiQuery({ name: '_limit', required: false, type: Number })
  findPhotos(@Param('id', ParseIntPipe) id: number, @Pagination() pagination) {
    return this.albumsService.findPhotos(id, pagination);
  }

  @Post()
  @HttpCode(201)
  @ApiOperation({ summary: 'Create an album' })
  create(@Body() dto: CreateAlbumDto) {
    return this.albumsService.create(dto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update an album' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateAlbumDto) {
    return this.albumsService.update(id, dto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Partially update an album' })
  patch(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateAlbumDto) {
    return this.albumsService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(200)
  @ApiOperation({ summary: 'Delete an album' })
  remove(@Param('id', ParseIntPipe) id: number) {
    this.albumsService.remove(id);
    return {};
  }
}
