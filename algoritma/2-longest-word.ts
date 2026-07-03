/**
 * SOAL 2: Cari Kata Terpanjang
 *
 * Input:  "Saya sangat senang mengerjakan soal algoritma"
 * Output: "mengerjakan: 11 character"
 *
 * Cara kerja:
 * 1. Split kalimat menjadi array kata
 * 2. Cari kata dengan length terpanjang menggunakan reduce
 * 3. Jika ada yang sama panjang, ambil yang pertama ditemukan
 */
export {};

function longestWord(sentence: string): string {
  if (!sentence.trim()) return '';

  const words = sentence.split(' ').filter((w) => w.length > 0);

  const longest = words.reduce((prev, current) =>
    current.length > prev.length ? current : prev,
  );

  return `${longest}: ${longest.length} character`;
}

// Test cases
const testCases = [
  {
    input: 'Saya sangat senang mengerjakan soal algoritma',
    expected: 'mengerjakan: 11 character',
  },
  { input: 'hello world', expected: 'hello: 5 character' },
  { input: 'a bb ccc', expected: 'ccc: 3 character' },
];

testCases.forEach(({ input, expected }) => {
  const result = longestWord(input);
  const status = result === expected ? '✅' : '❌';
  console.log(`${status} longestWord("${input}")`);
  console.log(`   Result:   "${result}"`);
  console.log(`   Expected: "${expected}"`);
});
