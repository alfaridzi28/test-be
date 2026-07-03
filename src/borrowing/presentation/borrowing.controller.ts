import { Controller, Post, Body, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBody } from '@nestjs/swagger';
import { BorrowingService } from '../application/borrowing.service';
import { BorrowBookDto, ReturnBookDto } from '../application/dto/borrowing.dto';

@ApiTags('Borrowing')
@Controller('borrowing')
export class BorrowingController {
  constructor(private readonly borrowingService: BorrowingService) {}

  @Post('borrow')
  @ApiOperation({
    summary: 'Borrow a book',
    description: `Meminjam buku dengan kondisi:
    - Member tidak boleh meminjam lebih dari 2 buku
    - Buku yang dipinjam tidak sedang dipinjam oleh member lain
    - Member tidak sedang dalam masa penalti`,
  })
  @ApiBody({ type: BorrowBookDto })
  @ApiResponse({ status: 201, description: 'Buku berhasil dipinjam' })
  @ApiResponse({ status: 400, description: 'Validasi gagal (penalti / limit / stok habis)' })
  @ApiResponse({ status: 404, description: 'Member atau buku tidak ditemukan' })
  borrowBook(@Body() dto: BorrowBookDto) {
    return this.borrowingService.borrowBook(dto);
  }

  @Post('return')
  @ApiOperation({
    summary: 'Return a book',
    description: `Mengembalikan buku dengan kondisi:
    - Buku yang dikembalikan harus buku yang dipinjam member tersebut
    - Jika terlambat lebih dari 7 hari, member kena penalti 3 hari tidak bisa pinjam`,
  })
  @ApiBody({ type: ReturnBookDto })
  @ApiResponse({ status: 201, description: 'Buku berhasil dikembalikan' })
  @ApiResponse({ status: 400, description: 'Buku bukan milik member ini' })
  @ApiResponse({ status: 404, description: 'Member atau buku tidak ditemukan' })
  returnBook(@Body() dto: ReturnBookDto) {
    return this.borrowingService.returnBook(dto);
  }

  @Get('active')
  @ApiOperation({
    summary: 'Get all active borrowings',
    description: 'Melihat semua peminjaman yang sedang aktif (belum dikembalikan)',
  })
  getActiveBorrowings() {
    return this.borrowingService.getActiveBorrowings();
  }
}
