import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { IsNull, Repository } from 'typeorm';
import { BorrowingTypeOrmEntity } from '../infrastructure/borrowing.typeorm-entity';
import { MemberTypeOrmEntity } from '../../members/infrastructure/member.typeorm-entity';
import { BookTypeOrmEntity } from '../../books/infrastructure/book.typeorm-entity';
import { BorrowBookDto, ReturnBookDto } from './dto/borrowing.dto';

// Konstanta bisnis — mudah diubah dan mudah dijelaskan saat interview
const MAX_BORROW_LIMIT = 2;       // Batas maksimal buku yang bisa dipinjam
const LATE_RETURN_DAYS = 7;       // Batas hari peminjaman sebelum kena penalti
const PENALTY_DAYS = 3;           // Durasi penalti dalam hari

@Injectable()
export class BorrowingService {
  constructor(
    @InjectRepository(BorrowingTypeOrmEntity)
    private readonly borrowingRepository: Repository<BorrowingTypeOrmEntity>,
    @InjectRepository(MemberTypeOrmEntity)
    private readonly memberRepository: Repository<MemberTypeOrmEntity>,
    @InjectRepository(BookTypeOrmEntity)
    private readonly bookRepository: Repository<BookTypeOrmEntity>,
  ) {}

  // ===== BORROW BOOK =====
  async borrowBook(dto: BorrowBookDto): Promise<BorrowingTypeOrmEntity> {
    // 1. Cari member
    const member = await this.memberRepository.findOne({
      where: { code: dto.memberCode },
    });
    if (!member) {
      throw new NotFoundException(`Member dengan kode ${dto.memberCode} tidak ditemukan`);
    }

    // 2. Cek apakah member sedang kena penalti
    if (member.penaltyUntil && new Date() < new Date(member.penaltyUntil)) {
      const penaltyEnd = new Date(member.penaltyUntil).toLocaleDateString('id-ID');
      throw new BadRequestException(
        `Member ${member.name} sedang kena penalti hingga ${penaltyEnd}. Tidak bisa meminjam buku.`,
      );
    }

    // 3. Cek jumlah buku yang sedang dipinjam member ini
    const currentBorrowCount = await this.borrowingRepository.count({
      where: { memberId: member.id, returnedAt: IsNull() },
    });
    if (currentBorrowCount >= MAX_BORROW_LIMIT) {
      throw new BadRequestException(
        `Member ${member.name} sudah meminjam ${currentBorrowCount} buku. Maksimal ${MAX_BORROW_LIMIT} buku.`,
      );
    }

    // 4. Cari buku
    const book = await this.bookRepository.findOne({
      where: { code: dto.bookCode },
    });
    if (!book) {
      throw new NotFoundException(`Buku dengan kode ${dto.bookCode} tidak ditemukan`);
    }

    // 5. Cek apakah buku masih tersedia (stok > 0)
    if (book.stock <= 0) {
      throw new BadRequestException(
        `Buku "${book.title}" sedang dipinjam oleh member lain.`,
      );
    }

    // 6. Kurangi stok buku
    book.stock -= 1;
    await this.bookRepository.save(book);

    // 7. Buat record peminjaman
    const borrowing = this.borrowingRepository.create({
      memberId: member.id,
      bookId: book.id,
      returnedAt: null,
    });

    return this.borrowingRepository.save(borrowing);
  }

  // ===== RETURN BOOK =====
  async returnBook(dto: ReturnBookDto): Promise<{
    message: string;
    penaltyApplied: boolean;
    penaltyUntil?: Date;
  }> {
    // 1. Cari member
    const member = await this.memberRepository.findOne({
      where: { code: dto.memberCode },
    });
    if (!member) {
      throw new NotFoundException(`Member dengan kode ${dto.memberCode} tidak ditemukan`);
    }

    // 2. Cari buku
    const book = await this.bookRepository.findOne({
      where: { code: dto.bookCode },
    });
    if (!book) {
      throw new NotFoundException(`Buku dengan kode ${dto.bookCode} tidak ditemukan`);
    }

    // 3. Cari record peminjaman yang aktif (belum dikembalikan)
    const borrowing = await this.borrowingRepository.findOne({
      where: {
        memberId: member.id,
        bookId: book.id,
        returnedAt: IsNull(),
      },
    });

    if (!borrowing) {
      throw new BadRequestException(
        `Member ${member.name} tidak memiliki peminjaman buku "${book.title}" yang aktif.`,
      );
    }

    // 4. Hitung apakah terlambat
    const borrowedAt = new Date(borrowing.borrowedAt);
    const now = new Date();
    const diffMs = now.getTime() - borrowedAt.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const isLate = diffDays > LATE_RETURN_DAYS;

    // 5. Update record peminjaman → tandai sudah dikembalikan
    borrowing.returnedAt = now;
    await this.borrowingRepository.save(borrowing);

    // 6. Kembalikan stok buku
    book.stock += 1;
    await this.bookRepository.save(book);

    // 7. Terapkan penalti jika terlambat
    let penaltyUntil: Date | undefined;
    if (isLate) {
      penaltyUntil = new Date();
      penaltyUntil.setDate(penaltyUntil.getDate() + PENALTY_DAYS);
      member.penaltyUntil = penaltyUntil;
      await this.memberRepository.save(member);
    }

    return {
      message: isLate
        ? `Buku dikembalikan terlambat ${diffDays} hari. Penalti diterapkan.`
        : `Buku "${book.title}" berhasil dikembalikan.`,
      penaltyApplied: isLate,
      ...(penaltyUntil && { penaltyUntil }),
    };
  }

  // Lihat semua peminjaman aktif
  async getActiveBorrowings(): Promise<BorrowingTypeOrmEntity[]> {
    return this.borrowingRepository.find({
      where: { returnedAt: IsNull() },
      relations: { member: true, book: true },
    });
  }
}
