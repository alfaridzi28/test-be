import { Test, TestingModule } from '@nestjs/testing';
import { BorrowingService } from '../src/borrowing/application/borrowing.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { BorrowingTypeOrmEntity } from '../src/borrowing/infrastructure/borrowing.typeorm-entity';
import { MemberTypeOrmEntity } from '../src/members/infrastructure/member.typeorm-entity';
import { BookTypeOrmEntity } from '../src/books/infrastructure/book.typeorm-entity';
import { BadRequestException, NotFoundException } from '@nestjs/common';

// Fungsi helper untuk membuat mock repository
const createMockRepository = () => ({
  findOne: jest.fn(),
  find: jest.fn(),
  count: jest.fn(),
  create: jest.fn(),
  save: jest.fn(),
});

describe('BorrowingService', () => {
  let service: BorrowingService;
  let borrowingRepo: ReturnType<typeof createMockRepository>;
  let memberRepo: ReturnType<typeof createMockRepository>;
  let bookRepo: ReturnType<typeof createMockRepository>;

  // Data fixture untuk testing
  const mockMember: MemberTypeOrmEntity = {
    id: 1,
    code: 'M001',
    name: 'Angga',
    penaltyUntil: null,
    createdAt: new Date(),
  };

  const mockBook: BookTypeOrmEntity = {
    id: 1,
    code: 'JK-45',
    title: 'Harry Potter',
    author: 'J.K Rowling',
    stock: 1,
    createdAt: new Date(),
  };

  beforeEach(async () => {
    borrowingRepo = createMockRepository();
    memberRepo = createMockRepository();
    bookRepo = createMockRepository();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        BorrowingService,
        {
          provide: getRepositoryToken(BorrowingTypeOrmEntity),
          useValue: borrowingRepo,
        },
        {
          provide: getRepositoryToken(MemberTypeOrmEntity),
          useValue: memberRepo,
        },
        {
          provide: getRepositoryToken(BookTypeOrmEntity),
          useValue: bookRepo,
        },
      ],
    }).compile();

    service = module.get<BorrowingService>(BorrowingService);
  });

  // ===== TEST BORROW =====
  describe('borrowBook()', () => {
    it('should borrow book successfully', async () => {
      memberRepo.findOne.mockResolvedValue(mockMember);
      borrowingRepo.count.mockResolvedValue(0); // 0 buku dipinjam
      bookRepo.findOne.mockResolvedValue({ ...mockBook, stock: 1 });
      bookRepo.save.mockResolvedValue({ ...mockBook, stock: 0 });
      borrowingRepo.create.mockReturnValue({ memberId: 1, bookId: 1, returnedAt: null });
      borrowingRepo.save.mockResolvedValue({
        id: 1,
        memberId: 1,
        bookId: 1,
        borrowedAt: new Date(),
        returnedAt: null,
      });

      const result = await service.borrowBook({
        memberCode: 'M001',
        bookCode: 'JK-45',
      });

      expect(result).toBeDefined();
      expect(result.memberId).toBe(1);
      expect(result.bookId).toBe(1);
    });

    it('should throw if member not found', async () => {
      memberRepo.findOne.mockResolvedValue(null);

      await expect(
        service.borrowBook({ memberCode: 'INVALID', bookCode: 'JK-45' }),
      ).rejects.toThrow(NotFoundException);
    });

    it('should throw if member is under penalty', async () => {
      const penaltyDate = new Date();
      penaltyDate.setDate(penaltyDate.getDate() + 2); // Penalti masih berlaku 2 hari lagi
      memberRepo.findOne.mockResolvedValue({ ...mockMember, penaltyUntil: penaltyDate });

      await expect(
        service.borrowBook({ memberCode: 'M001', bookCode: 'JK-45' }),
      ).rejects.toThrow(BadRequestException);
    });

    it('should throw if member already borrowed 2 books', async () => {
      memberRepo.findOne.mockResolvedValue(mockMember);
      borrowingRepo.count.mockResolvedValue(2); // Sudah pinjam 2 buku

      await expect(
        service.borrowBook({ memberCode: 'M001', bookCode: 'TW-11' }),
      ).rejects.toThrow(BadRequestException);
    });

    it('should throw if book stock is 0 (already borrowed)', async () => {
      memberRepo.findOne.mockResolvedValue(mockMember);
      borrowingRepo.count.mockResolvedValue(0);
      bookRepo.findOne.mockResolvedValue({ ...mockBook, stock: 0 }); // Stok habis

      await expect(
        service.borrowBook({ memberCode: 'M001', bookCode: 'JK-45' }),
      ).rejects.toThrow(BadRequestException);
    });
  });

  // ===== TEST RETURN =====
  describe('returnBook()', () => {
    it('should return book successfully without penalty', async () => {
      memberRepo.findOne.mockResolvedValue(mockMember);
      bookRepo.findOne.mockResolvedValue({ ...mockBook, stock: 0 });
      
      // Dipinjam kemarin (1 hari lalu) — tidak terlambat
      const borrowedAt = new Date();
      borrowedAt.setDate(borrowedAt.getDate() - 1);
      borrowingRepo.findOne.mockResolvedValue({
        id: 1,
        memberId: 1,
        bookId: 1,
        borrowedAt,
        returnedAt: null,
      });
      borrowingRepo.save.mockResolvedValue({});
      bookRepo.save.mockResolvedValue({ ...mockBook, stock: 1 });

      const result = await service.returnBook({
        memberCode: 'M001',
        bookCode: 'JK-45',
      });

      expect(result.penaltyApplied).toBe(false);
      expect(result.message).toContain('berhasil dikembalikan');
    });

    it('should apply penalty if returned after 7 days', async () => {
      memberRepo.findOne.mockResolvedValue(mockMember);
      bookRepo.findOne.mockResolvedValue({ ...mockBook, stock: 0 });

      // Dipinjam 10 hari lalu — terlambat!
      const borrowedAt = new Date();
      borrowedAt.setDate(borrowedAt.getDate() - 10);
      borrowingRepo.findOne.mockResolvedValue({
        id: 1,
        memberId: 1,
        bookId: 1,
        borrowedAt,
        returnedAt: null,
      });
      borrowingRepo.save.mockResolvedValue({});
      bookRepo.save.mockResolvedValue({ ...mockBook, stock: 1 });
      memberRepo.save.mockResolvedValue({});

      const result = await service.returnBook({
        memberCode: 'M001',
        bookCode: 'JK-45',
      });

      expect(result.penaltyApplied).toBe(true);
      expect(result.penaltyUntil).toBeDefined();
    });

    it('should throw if member did not borrow the book', async () => {
      memberRepo.findOne.mockResolvedValue(mockMember);
      bookRepo.findOne.mockResolvedValue(mockBook);
      borrowingRepo.findOne.mockResolvedValue(null); // Tidak ada record pinjam

      await expect(
        service.returnBook({ memberCode: 'M001', bookCode: 'JK-45' }),
      ).rejects.toThrow(BadRequestException);
    });
  });
});
