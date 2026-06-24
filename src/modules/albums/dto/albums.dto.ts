import { IsString, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateAlbumDto {
  @ApiProperty() @IsString() title: string;
}

export class UpdateAlbumDto {
  @ApiPropertyOptional() @IsOptional() @IsString() title?: string;
}
