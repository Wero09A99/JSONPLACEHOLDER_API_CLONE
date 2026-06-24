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
import { PostsService } from './posts.service';
import { Pagination } from '../../common/decorators/pagination.decorator';
import { PaginationInterceptor } from '../../common/interceptors/pagination.interceptor';
import { CreatePostDto, UpdatePostDto } from './dto/posts.dto';

@ApiTags('Posts')
@Controller('posts')
@UseInterceptors(PaginationInterceptor)
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @Get()
  @ApiOperation({ summary: 'Get all posts' })
  @ApiQuery({ name: 'userId', required: false, type: Number })
  @ApiQuery({ name: 'title_like', required: false, type: String })
  @ApiQuery({ name: '_page', required: false, type: Number })
  @ApiQuery({ name: '_limit', required: false, type: Number })
  @ApiQuery({ name: '_sort', required: false, type: String })
  @ApiQuery({ name: '_order', required: false, enum: ['asc', 'desc'] })
  findAll(
    @Pagination() pagination,
    @Query('userId') userId?: number,
    @Query('title_like') title_like?: string,
  ) {
    return this.postsService.findAll({ ...pagination, userId: userId ? +userId : undefined, title_like });
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a post by ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.postsService.findOne(id);
  }

  @Get(':id/comments')
  @ApiOperation({ summary: 'Get comments for a post' })
  @ApiQuery({ name: '_page', required: false, type: Number })
  @ApiQuery({ name: '_limit', required: false, type: Number })
  findComments(
    @Param('id', ParseIntPipe) id: number,
    @Pagination() pagination,
  ) {
    return this.postsService.findComments(id, pagination);
  }

  @Post()
  @HttpCode(201)
  @ApiOperation({ summary: 'Create a post' })
  create(@Body() dto: CreatePostDto) {
    return this.postsService.create(dto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a post' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdatePostDto) {
    return this.postsService.update(id, dto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Partially update a post' })
  patch(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdatePostDto) {
    return this.postsService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(200)
  @ApiOperation({ summary: 'Delete a post' })
  remove(@Param('id', ParseIntPipe) id: number) {
    this.postsService.remove(id);
    return {};
  }
}
