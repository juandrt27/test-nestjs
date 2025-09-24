import { DataSource } from 'typeorm';
import { Invoice } from './src/invoices/entities/invoice.entity';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: +(process.env.DB_PORT || 5432),
  username: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASS || '123456',
  database: process.env.DB_NAME || 'test-typeorm',
  schema: 'bill',
  entities: [Invoice],
  migrations: ['src/migrations/*.ts'],
});
