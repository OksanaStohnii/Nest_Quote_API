import { Injectable } from '@nestjs/common';
import { Quote } from './entity/quotes.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class QuotesService {
  constructor(
    @InjectRepository(Quote)
    private quotesRepository: Repository<Quote>,
  ) {}

  getAll(): Promise<Quote[]> {
    return this.quotesRepository.find();
  }

  findOne(id: number): Promise<Quote | null> {
    return this.quotesRepository.findOne({ where: { id } });
  }

  create(quote: Partial<Quote>): Promise<Quote> {
    const newQoute = this.quotesRepository.create(quote);
    return this.quotesRepository.save(newQoute);
  }

  async update(id: number, quote: Partial<Quote>): Promise<Quote | null> {
    await this.quotesRepository.update(id, quote);
    return this.quotesRepository.findOne({ where: { id } });
  }

  async remove(id: number): Promise<void> {
    await this.quotesRepository.delete(id);
  }
}
