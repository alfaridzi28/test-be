import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BookTypeOrmEntity } from '../infrastructure/book.typeorm-entity';

@Injectable()
export class BooksService {
  constructor(
    @InjectRepository(BookTypeOrmEntity)
    private readonly bookRepository: Repository<BookTypeOrmEntity>,
  ) {}

  // Tampilkan semua buku dengan stok yang tersedia (tidak menghitung yang dipinjam)
  // Catatan: stok dikurangi oleh BorrowingService saat dipinjam, dikembalikan saat return
  async findAllAvailable(): Promise<BookTypeOrmEntity[]> {
    return this.bookRepository.find();
  }

  async findByCode(code: string): Promise<BookTypeOrmEntity | null> {
    return this.bookRepository.findOne({ where: { code } });
  }

  async findById(id: number): Promise<BookTypeOrmEntity | null> {
    return this.bookRepository.findOne({ where: { id } });
  }

  async save(book: BookTypeOrmEntity): Promise<BookTypeOrmEntity> {
    return this.bookRepository.save(book);
  }
}
