import { IsString } from 'class-validator';
import { Expose } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';
export class QuoteResponseDto {
  @ApiProperty()
  @Expose()
  id: number;

  @ApiProperty()
  @IsString()
  @Expose()
  quote: string;

  @ApiProperty()
  @IsString()
  @Expose()
  author: string;
}
