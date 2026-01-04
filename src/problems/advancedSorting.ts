type Student = {
  name: string;
  grades: number[];
};

const students: Student[] = [
  { name: "Ali", grades: [80, 85, 90] },
  { name: "Sara", grades: [95, 92, 88] },
  { name: "John", grades: [70, 75, 72] },
];

function getAverage(grades: number[]): number {
  return grades.reduce((sum, g) => sum + g, 0) / grades.length;
}

function sortByAverage(arr: Student[]): Student[] {
  return arr.sort((a, b) => getAverage(b.grades) - getAverage(a.grades));
}

console.log(sortByAverage(students));
