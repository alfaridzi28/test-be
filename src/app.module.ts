import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BooksModule } from './books/books.module';
import { MembersModule } from './members/members.module';
import { BorrowingModule } from './borrowing/borrowing.module';
import { DatabaseModule } from './database/database.module';
import { BookTypeOrmEntity } from './books/infrastructure/book.typeorm-entity';
import { MemberTypeOrmEntity } from './members/infrastructure/member.typeorm-entity';
import { BorrowingTypeOrmEntity } from './borrowing/infrastructure/borrowing.typeorm-entity';

@Module({
  imports: [
    // Database configuration — menggunakan SQLite (sql.js) agar tidak perlu install server
    TypeOrmModule.forRoot({
      type: 'sqljs',
      autoSave: true,
      location: 'database.db',  // File database disimpan di root project
      entities: [BookTypeOrmEntity, MemberTypeOrmEntity, BorrowingTypeOrmEntity],
      synchronize: true,        // Otomatis buat/update tabel sesuai entity (hanya untuk development)
      logging: false,
    }),
    BooksModule,
    MembersModule,
    BorrowingModule,
    DatabaseModule,
  ],
})
export class AppModule {}
