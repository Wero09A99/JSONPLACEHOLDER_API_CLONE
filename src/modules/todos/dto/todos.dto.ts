import { IsString, IsBoolean, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateTodoDto {
  @ApiProperty() @IsString() title: string;
  @ApiPropertyOptional({ default: false }) @IsOptional() @IsBoolean() completed?: boolean;
}

export class UpdateTodoDto {
  @ApiPropertyOptional() @IsOptional() @IsString() title?: string;
  @ApiPropertyOptional() @IsOptional() @IsBoolean() completed?: boolean;
}
