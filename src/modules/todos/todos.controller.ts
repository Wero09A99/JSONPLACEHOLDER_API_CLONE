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
import { TodosService } from './todos.service';
import { Pagination } from '../../common/decorators/pagination.decorator';
import { PaginationInterceptor } from '../../common/interceptors/pagination.interceptor';
import { CreateTodoDto, UpdateTodoDto } from './dto/todos.dto';

@ApiTags('Todos')
@Controller('todos')
@UseInterceptors(PaginationInterceptor)
export class TodosController {
  constructor(private readonly todosService: TodosService) {}

  @Get()
  @ApiOperation({ summary: 'Get all todos' })
  @ApiQuery({ name: 'userId', required: false, type: Number })
  @ApiQuery({ name: 'completed', required: false, type: Boolean })
  @ApiQuery({ name: '_page', required: false, type: Number })
  @ApiQuery({ name: '_limit', required: false, type: Number })
  @ApiQuery({ name: '_sort', required: false, type: String })
  @ApiQuery({ name: '_order', required: false, enum: ['asc', 'desc'] })
  findAll(
    @Pagination() pagination,
    @Query('userId') userId?: number,
    @Query('completed') completed?: string,
  ) {
    return this.todosService.findAll({
      ...pagination,
      userId: userId ? +userId : undefined,
      completed: completed !== undefined ? completed === 'true' : undefined,
    });
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a todo by ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.todosService.findOne(id);
  }

  @Post()
  @HttpCode(201)
  @ApiOperation({ summary: 'Create a todo' })
  create(@Body() dto: CreateTodoDto) {
    return this.todosService.create(dto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a todo' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateTodoDto) {
    return this.todosService.update(id, dto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Partially update a todo' })
  patch(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateTodoDto) {
    return this.todosService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(200)
  @ApiOperation({ summary: 'Delete a todo' })
  remove(@Param('id', ParseIntPipe) id: number) {
    this.todosService.remove(id);
    return {};
  }
}
