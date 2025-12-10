import {
  Controller,
  Get,
  Post,
  Delete,
  Param,
  Body,
  Patch,
} from '@nestjs/common';
import { QuotesService } from './quotes.service';
import { Quote } from './entity/quotes.entity';
import { ParseIntPipe, UsePipes, ValidationPipe } from '@nestjs/common';
import { QuoteResponseDto } from './dto/quote.response.dto';
import { Public } from 'src/auth/public.decorator';
import { CreateQuoteDto } from './dto/create.dto';
import { UpdateQuoteDto } from './dto/update.dto';
import {
  ApiTags,
  ApiOperation,
  ApiBearerAuth,
  ApiResponse,
} from '@nestjs/swagger';

@ApiTags('quotes')
@Controller('quotes')
@UsePipes(new ValidationPipe())
export class QuotesController {
  constructor(private readonly quotesService: QuotesService) {}

  @ApiOperation({ summary: 'Get all quotes' })
  @ApiResponse({ status: 200, description: 'List of quotes returned' })
  @Public()
  @Get('')
  getAllQuote(): Promise<QuoteResponseDto[]> {
    return this.quotesService.getAll();
  }

  @ApiOperation({ summary: 'Get quote by id' })
  @ApiResponse({ status: 200, description: 'Quote found' })
  @ApiResponse({ status: 404, description: 'Quote not found' })
  @Public()
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.quotesService.findOne(id);
  }

  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create new quote' })
  @ApiResponse({ status: 201, description: 'Quote created' })
  @Post()
  createQuote(@Body() dto: CreateQuoteDto): Promise<Quote> {
    return this.quotesService.create(dto);
  }

  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update quote' })
  @ApiResponse({ status: 200, description: 'Quote updated' })
  @Patch(':id')
  updateQuote(
    @Param('id') id: string,
    @Body() dto: UpdateQuoteDto,
  ): Promise<Quote | null> {
    return this.quotesService.update(Number(id), dto);
  }

  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete quote' })
  @ApiResponse({ status: 200, description: 'Quote deleted' })
  @Delete(':id')
  removeQuote(@Param('id') id: string): Promise<void> {
    return this.quotesService.remove(Number(id));
  }
}
