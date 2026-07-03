// Domain Entity — tidak bergantung pada TypeORM atau framework apapun
// Ini adalah representasi murni dari konsep "Buku" dalam bisnis kita
export class Book {
  id: number;
  code: string;
  title: string;
  author: string;
  stock: number;
  createdAt: Date;
}
