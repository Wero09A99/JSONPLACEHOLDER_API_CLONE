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
import { PhotosService } from './photos.service';
import { Pagination } from '../../common/decorators/pagination.decorator';
import { PaginationInterceptor } from '../../common/interceptors/pagination.interceptor';
import { CreatePhotoDto, UpdatePhotoDto } from './dto/photos.dto';

@ApiTags('Photos')
@Controller('photos')
@UseInterceptors(PaginationInterceptor)
export class PhotosController {
  constructor(private readonly photosService: PhotosService) {}

  @Get()
  @ApiOperation({ summary: 'Get all photos' })
  @ApiQuery({ name: 'albumId', required: false, type: Number })
  @ApiQuery({ name: '_page', required: false, type: Number })
  @ApiQuery({ name: '_limit', required: false, type: Number })
  @ApiQuery({ name: '_sort', required: false, type: String })
  @ApiQuery({ name: '_order', required: false, enum: ['asc', 'desc'] })
  findAll(@Pagination() pagination, @Query('albumId') albumId?: number) {
    return this.photosService.findAll({ ...pagination, albumId: albumId ? +albumId : undefined });
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a photo by ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.photosService.findOne(id);
  }

  @Post()
  @HttpCode(201)
  @ApiOperation({ summary: 'Create a photo' })
  create(@Body() dto: CreatePhotoDto) {
    return this.photosService.create(dto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a photo' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdatePhotoDto) {
    return this.photosService.update(id, dto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Partially update a photo' })
  patch(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdatePhotoDto) {
    return this.photosService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(200)
  @ApiOperation({ summary: 'Delete a photo' })
  remove(@Param('id', ParseIntPipe) id: number) {
    this.photosService.remove(id);
    return {};
  }
}
