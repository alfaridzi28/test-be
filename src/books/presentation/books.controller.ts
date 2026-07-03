import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { BooksService } from '../application/books.service';

@ApiTags('Books')
@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) { }

  @Get()
  @ApiOperation({
    summary: 'Get all available books',
    description:
      'Menampilkan semua buku beserta stok yang tersedia. Buku yang sedang dipinjam akan berkurang stoknya.',
  })
  @ApiResponse({
    status: 200,
    description: 'Daftar buku berhasil diambil',
    schema: {
      example: [
        {
          id: 1,
          code: 'JK-45',
          title: 'Harry Potter',
          author: 'J.K Rowling',
          stock: 1,
        },
      ],
    },
  })
  findAll() {
    return this.booksService.findAllAvailable();
  }
}
