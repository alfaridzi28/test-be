/**
 * SOAL 3: Hitung Kemunculan QUERY di INPUT
 *
 * INPUT  = ['xc', 'dz', 'bbb', 'dz']
 * QUERY  = ['bbb', 'ac', 'dz']
 * OUTPUT = [1, 0, 2]
 *
 * Cara kerja:
 * 1. Buat frequency map dari INPUT (O(n) untuk build, O(1) untuk lookup)
 * 2. Untuk setiap kata di QUERY, ambil nilainya dari map (0 jika tidak ada)
 *
 * Time complexity: O(n + m) di mana n = INPUT.length, m = QUERY.length
 * Lebih efisien dari O(n*m) naive approach
 */

function queryCount(input: string[], query: string[]): number[] {
  // Build frequency map: { 'dz': 2, 'xc': 1, 'bbb': 1 }
  const frequencyMap = new Map<string, number>();
  for (const word of input) {
    frequencyMap.set(word, (frequencyMap.get(word) ?? 0) + 1);
  }

  // Untuk setiap query, cari di map
  return query.map((q) => frequencyMap.get(q) ?? 0);
}

// Test cases
const INPUT = ['xc', 'dz', 'bbb', 'dz'];
const QUERY = ['bbb', 'ac', 'dz'];
const OUTPUT = queryCount(INPUT, QUERY);

console.log('INPUT:', INPUT);
console.log('QUERY:', QUERY);
console.log('OUTPUT:', OUTPUT);

const expected = [1, 0, 2];
const isCorrect = JSON.stringify(OUTPUT) === JSON.stringify(expected);
console.log(`\n${isCorrect ? '✅' : '❌'} Expected: [${expected}], Got: [${OUTPUT}]`);
