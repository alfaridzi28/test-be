import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BookTypeOrmEntity } from './infrastructure/book.typeorm-entity';
import { BooksService } from './application/books.service';
import { BooksController } from './presentation/books.controller';

@Module({
  imports: [TypeOrmModule.forFeature([BookTypeOrmEntity])],
  controllers: [BooksController],
  providers: [BooksService],
  exports: [BooksService], // Export agar bisa dipakai modul lain (BorrowingModule)
})
export class BooksModule {}
