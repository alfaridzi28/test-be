/**
 * SOAL 1: Reverse Alphabet, Angka Tetap di Akhir
 *
 * Input:  "NEGIE1"
 * Output: "EIGEN1"
 *
 * Cara kerja:
 * 1. Pisahkan karakter huruf dan angka
 * 2. Reverse hanya bagian hurufnya
 * 3. Gabungkan kembali: huruf_reversed + angka
 */
export {};

function reverseAlphabet(str: string): string {
  // Pisahkan huruf dan angka
  const letters = str.split('').filter((c) => /[a-zA-Z]/.test(c));
  const numbers = str.split('').filter((c) => /[0-9]/.test(c));

  // Reverse array huruf
  const reversedLetters = letters.reverse();

  // Gabung: huruf terbalik + angka di akhir
  return [...reversedLetters, ...numbers].join('');
}

// Test cases
const testCases = [
  { input: 'NEGIE1', expected: 'EIGEN1' },
  { input: 'HELLO123', expected: 'OLLEH123' },
  { input: 'ABC', expected: 'CBA' },
  { input: '123', expected: '123' },
];

testCases.forEach(({ input, expected }) => {
  const result = reverseAlphabet(input);
  const status = result === expected ? '✅' : '❌';
  console.log(`${status} reverseAlphabet("${input}") = "${result}" (expected: "${expected}")`);
});
