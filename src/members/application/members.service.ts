import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { IsNull, Repository } from 'typeorm';
import { MemberTypeOrmEntity } from '../infrastructure/member.typeorm-entity';
import { BorrowingTypeOrmEntity } from '../../borrowing/infrastructure/borrowing.typeorm-entity';

@Injectable()
export class MembersService {
  constructor(
    @InjectRepository(MemberTypeOrmEntity)
    private readonly memberRepository: Repository<MemberTypeOrmEntity>,
    @InjectRepository(BorrowingTypeOrmEntity)
    private readonly borrowingRepository: Repository<BorrowingTypeOrmEntity>,
  ) {}

  // Tampilkan semua member beserta jumlah buku yang sedang dipinjam
  async findAllWithBorrowCount(): Promise<
    (MemberTypeOrmEntity & { borrowedCount: number })[]
  > {
    const members = await this.memberRepository.find();

    const result = await Promise.all(
      members.map(async (member) => {
        const borrowedCount = await this.borrowingRepository.count({
          where: { memberId: member.id, returnedAt: IsNull() },
        });
        return { ...member, borrowedCount };
      }),
    );

    return result;
  }

  async findByCode(code: string): Promise<MemberTypeOrmEntity | null> {
    return this.memberRepository.findOne({ where: { code } });
  }

  async findById(id: number): Promise<MemberTypeOrmEntity | null> {
    return this.memberRepository.findOne({ where: { id } });
  }

  async save(member: MemberTypeOrmEntity): Promise<MemberTypeOrmEntity> {
    return this.memberRepository.save(member);
  }
}
