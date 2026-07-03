// Domain Entity — Member
export class Member {
  id: number;
  code: string;
  name: string;
  penaltyUntil: Date | null; // null = tidak sedang kena penalti
  createdAt: Date;

  // Business logic: cek apakah member sedang kena penalti
  isUnderPenalty(): boolean {
    if (!this.penaltyUntil) return false;
    return new Date() < this.penaltyUntil;
  }
}
