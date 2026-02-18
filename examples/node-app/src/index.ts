export function calculateSum(numbers: number[]): number {
  return numbers.reduce((acc, num) => acc + num, 0);
}

export function formatName(first: string, last: string): string {
  return `${first.trim()} ${last.trim()}`;
}

export function greet(name: string): string {
  return `Hello, ${name}!`;
}

const result = calculateSum([1, 2, 3, 4, 5]);
console.log(greet('World'));
console.log(`Sum: ${result}`);
console.log(formatName('John', 'Doe'));
