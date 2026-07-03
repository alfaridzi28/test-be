import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsInt, Min } from 'class-validator';

export class CreateBookDto {
  @ApiProperty({ example: 'JK-45', description: 'Kode unik buku' })
  @IsString()
  @IsNotEmpty()
  code: string;

  @ApiProperty({ example: 'Harry Potter', description: 'Judul buku' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({ example: 'J.K Rowling', description: 'Penulis buku' })
  @IsString()
  @IsNotEmpty()
  author: string;

  @ApiProperty({ example: 1, description: 'Jumlah stok buku' })
  @IsInt()
  @Min(0)
  stock: number;
}
