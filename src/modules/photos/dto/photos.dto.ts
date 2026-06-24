import { IsString, IsInt, Min, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreatePhotoDto {
  @ApiProperty() @IsInt() @Min(1) albumId: number;
  @ApiProperty() @IsString() title: string;
  @ApiProperty() @IsString() url: string;
  @ApiProperty() @IsString() thumbnailUrl: string;
}

export class UpdatePhotoDto {
  @ApiPropertyOptional() @IsOptional() @IsInt() @Min(1) albumId?: number;
  @ApiPropertyOptional() @IsOptional() @IsString() title?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() url?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() thumbnailUrl?: string;
}
