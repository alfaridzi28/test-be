import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BorrowingTypeOrmEntity } from './infrastructure/borrowing.typeorm-entity';
import { MemberTypeOrmEntity } from '../members/infrastructure/member.typeorm-entity';
import { BookTypeOrmEntity } from '../books/infrastructure/book.typeorm-entity';
import { BorrowingService } from './application/borrowing.service';
import { BorrowingController } from './presentation/borrowing.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      BorrowingTypeOrmEntity,
      MemberTypeOrmEntity,
      BookTypeOrmEntity,
    ]),
  ],
  controllers: [BorrowingController],
  providers: [BorrowingService],
  exports: [BorrowingService],
})
export class BorrowingModule {}
