import 'reflect-metadata';
import { DataSource } from 'typeorm';
//import { Quote } from './quotes/entity/quotes.entity';

export default new DataSource({
  type: 'sqlite',
  database: 'database.sqlite',
  entities: ['src/**/*.entity.ts'],
  //migrations: ['src/**/migrations/*.ts'],
  synchronize: true,
  logging: true,
});
