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
import { CommentsService } from './comments.service';
import { Pagination } from '../../common/decorators/pagination.decorator';
import { PaginationInterceptor } from '../../common/interceptors/pagination.interceptor';
import { CreateCommentDto, UpdateCommentDto } from './dto/comments.dto';

@ApiTags('Comments')
@Controller('comments')
@UseInterceptors(PaginationInterceptor)
export class CommentsController {
  constructor(private readonly commentsService: CommentsService) {}

  @Get()
  @ApiOperation({ summary: 'Get all comments' })
  @ApiQuery({ name: 'postId', required: false, type: Number })
  @ApiQuery({ name: '_page', required: false, type: Number })
  @ApiQuery({ name: '_limit', required: false, type: Number })
  @ApiQuery({ name: '_sort', required: false, type: String })
  @ApiQuery({ name: '_order', required: false, enum: ['asc', 'desc'] })
  findAll(
    @Pagination() pagination,
    @Query('postId') postId?: number,
  ) {
    return this.commentsService.findAll({ ...pagination, postId: postId ? +postId : undefined });
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a comment by ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.commentsService.findOne(id);
  }

  @Post()
  @HttpCode(201)
  @ApiOperation({ summary: 'Create a comment' })
  create(@Body() dto: CreateCommentDto) {
    return this.commentsService.create(dto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a comment' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateCommentDto) {
    return this.commentsService.update(id, dto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Partially update a comment' })
  patch(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateCommentDto) {
    return this.commentsService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(200)
  @ApiOperation({ summary: 'Delete a comment' })
  remove(@Param('id', ParseIntPipe) id: number) {
    this.commentsService.remove(id);
    return {};
  }
}
