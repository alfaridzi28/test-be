import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { BadRequestException } from '@nestjs/common';
import { BorrowingService } from './borrowing.service';
import { BorrowingTypeOrmEntity } from '../infrastructure/borrowing.typeorm-entity';
import { MemberTypeOrmEntity } from '../../members/infrastructure/member.typeorm-entity';
import { BookTypeOrmEntity } from '../../books/infrastructure/book.typeorm-entity';

describe('BorrowingService', () => {
  let service: BorrowingService;

  // Membuat mock (tiruan) untuk repository database
  const mockBorrowingRepo = {
    count: jest.fn(),
    create: jest.fn(),
    save: jest.fn(),
    findOne: jest.fn(),
  };
  const mockMemberRepo = {
    findOne: jest.fn(),
    save: jest.fn(),
  };
  const mockBookRepo = {
    findOne: jest.fn(),
    save: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        BorrowingService,
        {
          provide: getRepositoryToken(BorrowingTypeOrmEntity),
          useValue: mockBorrowingRepo,
        },
        {
          provide: getRepositoryToken(MemberTypeOrmEntity),
          useValue: mockMemberRepo,
        },
        {
          provide: getRepositoryToken(BookTypeOrmEntity),
          useValue: mockBookRepo,
        },
      ],
    }).compile();

    service = module.get<BorrowingService>(BorrowingService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('borrowBook', () => {
    it('should throw BadRequestException if member is currently penalized', async () => {
      // Skenario: Member sedang dihukum hingga masa depan
      const futureDate = new Date();
      futureDate.setDate(futureDate.getDate() + 3);

      mockMemberRepo.findOne.mockResolvedValue({
        id: 1,
        code: 'M001',
        name: 'Angga',
        penaltyUntil: futureDate, // Masih penalti
      });

      await expect(
        service.borrowBook({ memberCode: 'M001', bookCode: 'JK-45' }),
      ).rejects.toThrow(BadRequestException);
    });

    it('should throw BadRequestException if member already borrowed 2 books', async () => {
      // Skenario: Member tidak dihukum, tapi sudah pinjam 2 buku
      mockMemberRepo.findOne.mockResolvedValue({
        id: 1,
        code: 'M001',
        name: 'Angga',
        penaltyUntil: null, 
      });

      // Mock jumlah pinjaman aktif adalah 2 (Maksimal)
      mockBorrowingRepo.count.mockResolvedValue(2);

      await expect(
        service.borrowBook({ memberCode: 'M001', bookCode: 'JK-45' }),
      ).rejects.toThrow(BadRequestException);
    });
  });
});
