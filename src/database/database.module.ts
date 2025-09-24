import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Invoice } from '../invoices/entities/invoice.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: '',
      port: 5432,
      username: 'postgres',
      password: '123456',
      database: 'test-typeorm',
      schema: 'bill',
      entities: [Invoice],
      synchronize: false,
      migrations: ['dist/migrations/*.js'],
    }),
  ],
})
export class DatabaseModule {}
