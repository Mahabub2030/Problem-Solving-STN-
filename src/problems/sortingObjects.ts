type Car = {
  make: string;
  model: string;
  year: number;
};

const cars: Car[] = [
  { make: "Toyota", model: "Corolla", year: 2018 },
  { make: "Honda", model: "Civic", year: 2015 },
  { make: "Ford", model: "Focus", year: 2020 },
];

function sortCarsByYear(arr: Car[]): Car[] {
  return arr.sort((a, b) => a.year - b.year);
}

console.log(sortCarsByYear(cars));
