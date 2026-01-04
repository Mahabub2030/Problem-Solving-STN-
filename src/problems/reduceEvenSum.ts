const numbers: number[] = [1, 2, 3, 4, 5, 6];

function sumEvenNumbers(arr: number[]): number {
  return arr.reduce((sum, num) => {
    return num % 2 === 0 ? sum + num : sum;
  }, 0);
}

console.log(sumEvenNumbers(numbers));
