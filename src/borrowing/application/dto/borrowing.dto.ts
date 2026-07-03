import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class BorrowBookDto {
  @ApiProperty({ example: 'M001', description: 'Kode member yang meminjam' })
  @IsString()
  @IsNotEmpty()
  memberCode: string;

  @ApiProperty({ example: 'JK-45', description: 'Kode buku yang akan dipinjam' })
  @IsString()
  @IsNotEmpty()
  bookCode: string;
}

export class ReturnBookDto {
  @ApiProperty({ example: 'M001', description: 'Kode member yang mengembalikan' })
  @IsString()
  @IsNotEmpty()
  memberCode: string;

  @ApiProperty({ example: 'JK-45', description: 'Kode buku yang dikembalikan' })
  @IsString()
  @IsNotEmpty()
  bookCode: string;
}
