import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { MembersService } from '../application/members.service';

@ApiTags('Members')
@Controller('members')
export class MembersController {
  constructor(private readonly membersService: MembersService) {}

  @Get()
  @ApiOperation({
    summary: 'Get all members with borrow count',
    description:
      'Menampilkan semua member beserta jumlah buku yang sedang dipinjam oleh masing-masing member.',
  })
  @ApiResponse({
    status: 200,
    description: 'Daftar member berhasil diambil',
    schema: {
      example: [
        {
          id: 1,
          code: 'M001',
          name: 'Angga',
          penaltyUntil: null,
          borrowedCount: 1,
        },
      ],
    },
  })
  findAll() {
    return this.membersService.findAllWithBorrowCount();
  }
}
