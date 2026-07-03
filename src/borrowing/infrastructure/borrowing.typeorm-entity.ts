import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { MemberTypeOrmEntity } from '../../members/infrastructure/member.typeorm-entity';
import { BookTypeOrmEntity } from '../../books/infrastructure/book.typeorm-entity';

@Entity('borrowings')
export class BorrowingTypeOrmEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  memberId: number;

  @Column()
  bookId: number;

  // Tanggal dipinjam (otomatis saat record dibuat)
  @CreateDateColumn()
  borrowedAt: Date;

  // Tanggal dikembalikan — null jika belum dikembalikan
  @Column({ type: 'datetime', nullable: true, default: null })
  returnedAt: Date | null;

  @ManyToOne(() => MemberTypeOrmEntity)
  @JoinColumn({ name: 'memberId' })
  member: MemberTypeOrmEntity;

  @ManyToOne(() => BookTypeOrmEntity)
  @JoinColumn({ name: 'bookId' })
  book: BookTypeOrmEntity;
}
