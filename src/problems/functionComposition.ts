function square(num: number): number {
  return num * num;
}

function double(num: number): number {
  return num * 2;
}

function addFive(num: number): number {
  return num + 5;
}

function composedFunction(num: number): number {
  return addFive(double(square(num)));
}

console.log(composedFunction(3)); // 23
