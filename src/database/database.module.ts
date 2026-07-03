import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SeedService } from './seed.service';
import { BookTypeOrmEntity } from '../books/infrastructure/book.typeorm-entity';
import { MemberTypeOrmEntity } from '../members/infrastructure/member.typeorm-entity';

@Module({
  imports: [TypeOrmModule.forFeature([BookTypeOrmEntity, MemberTypeOrmEntity])],
  providers: [SeedService],
})
export class DatabaseModule {}
