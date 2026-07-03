import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('members')
export class MemberTypeOrmEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  code: string;

  @Column()
  name: string;

  // Tanggal penalti berakhir — null jika tidak ada penalti
  @Column({ type: 'datetime', nullable: true, default: null })
  penaltyUntil: Date | null;

  @CreateDateColumn()
  createdAt: Date;
}
