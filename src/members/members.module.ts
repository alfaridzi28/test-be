import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BorrowingTypeOrmEntity } from '../borrowing/infrastructure/borrowing.typeorm-entity';
import { MemberTypeOrmEntity } from './infrastructure/member.typeorm-entity';
import { MembersService } from './application/members.service';
import { MembersController } from './presentation/members.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([MemberTypeOrmEntity, BorrowingTypeOrmEntity]),
  ],
  controllers: [MembersController],
  providers: [MembersService],
  exports: [MembersService],
})
export class MembersModule {}
