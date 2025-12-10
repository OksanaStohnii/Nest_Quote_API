import { IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateQuoteDto {
  @ApiProperty()
  @IsString()
  quote: string;

  @ApiProperty()
  @IsString()
  author: string;
}
