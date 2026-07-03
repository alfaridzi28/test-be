// Infrastructure Layer — TypeORM Entity (mapping domain ke database)
// Ini berbeda dari domain entity — ini adalah "tabel" di database
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('books')
export class BookTypeOrmEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  code: string;

  @Column()
  title: string;

  @Column()
  author: string;

  @Column({ default: 1 })
  stock: number;

  @CreateDateColumn()
  createdAt: Date;
}
