import { IsString, IsOptional } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateQuoteDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  quote?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  author?: string;
}
