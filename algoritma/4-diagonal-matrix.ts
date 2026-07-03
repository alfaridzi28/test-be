/**
 * SOAL 4: Selisih Diagonal Matriks NxN
 *
 * Matrix = [[1, 2, 0], [4, 5, 6], [7, 8, 9]]
 *
 * Diagonal Pertama (kiri-atas → kanan-bawah): [i][i]
 *   1 + 5 + 9 = 15
 *
 * Diagonal Kedua (kanan-atas → kiri-bawah): [i][n-1-i]
 *   0 + 5 + 7 = 12
 *
 * Hasil = |15 - 12| = 3
 *
 * Cara kerja:
 * - Loop sekali (O(n)) — tidak perlu nested loop
 * - Index diagonal pertama: matrix[i][i]
 * - Index diagonal kedua:   matrix[i][n-1-i]
 */

function diagonalDifference(matrix: number[][]): number {
  const n = matrix.length;
  let primaryDiagonal = 0;   // Diagonal kiri-atas ke kanan-bawah
  let secondaryDiagonal = 0; // Diagonal kanan-atas ke kiri-bawah

  for (let i = 0; i < n; i++) {
    primaryDiagonal += matrix[i][i];
    secondaryDiagonal += matrix[i][n - 1 - i];
  }

  console.log(`Diagonal pertama: ${primaryDiagonal}`);
  console.log(`Diagonal kedua:   ${secondaryDiagonal}`);

  return Math.abs(primaryDiagonal - secondaryDiagonal);
}

// Test dari README
const matrix1 = [
  [1, 2, 0],
  [4, 5, 6],
  [7, 8, 9],
];

const result1 = diagonalDifference(matrix1);
console.log(`Selisih diagonal: ${result1}`);
console.log(`\n${result1 === 3 ? '✅' : '❌'} Expected: 3, Got: ${result1}`);

// Test tambahan — matriks 2x2
console.log('\n--- Test 2x2 ---');
const matrix2 = [
  [4, 3],
  [2, 1],
];
const result2 = diagonalDifference(matrix2);
// Diagonal 1: 4+1=5, Diagonal 2: 3+2=5, Selisih: 0
console.log(`Selisih diagonal: ${result2}`);
console.log(`${result2 === 0 ? '✅' : '❌'} Expected: 0, Got: ${result2}`);
