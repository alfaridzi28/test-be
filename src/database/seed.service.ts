import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BookTypeOrmEntity } from '../books/infrastructure/book.typeorm-entity';
import { MemberTypeOrmEntity } from '../members/infrastructure/member.typeorm-entity';

// Mock data sesuai README
const BOOKS_SEED = [
  { code: 'JK-45', title: 'Harry Potter', author: 'J.K Rowling', stock: 1 },
  { code: 'SHR-1', title: 'A Study in Scarlet', author: 'Arthur Conan Doyle', stock: 1 },
  { code: 'TW-11', title: 'Twilight', author: 'Stephenie Meyer', stock: 1 },
  { code: 'HOB-83', title: 'The Hobbit, or There and Back Again', author: 'J.R.R. Tolkien', stock: 1 },
  { code: 'NRN-7', title: 'The Lion, the Witch and the Wardrobe', author: 'C.S. Lewis', stock: 1 },
];

const MEMBERS_SEED = [
  { code: 'M001', name: 'Angga' },
  { code: 'M002', name: 'Ferry' },
  { code: 'M003', name: 'Putri' },
];

@Injectable()
export class SeedService implements OnModuleInit {
  constructor(
    @InjectRepository(BookTypeOrmEntity)
    private readonly bookRepository: Repository<BookTypeOrmEntity>,
    @InjectRepository(MemberTypeOrmEntity)
    private readonly memberRepository: Repository<MemberTypeOrmEntity>,
  ) {}

  // OnModuleInit → otomatis dijalankan saat aplikasi start
  async onModuleInit() {
    await this.seedBooks();
    await this.seedMembers();
  }

  private async seedBooks() {
    for (const bookData of BOOKS_SEED) {
      const existing = await this.bookRepository.findOne({
        where: { code: bookData.code },
      });
      // Hanya insert jika belum ada (idempotent)
      if (!existing) {
        await this.bookRepository.save(this.bookRepository.create(bookData));
      }
    }
    console.log('✅ Books seed completed');
  }

  private async seedMembers() {
    for (const memberData of MEMBERS_SEED) {
      const existing = await this.memberRepository.findOne({
        where: { code: memberData.code },
      });
      if (!existing) {
        await this.memberRepository.save(
          this.memberRepository.create({ ...memberData, penaltyUntil: null }),
        );
      }
    }
    console.log('✅ Members seed completed');
  }
}
