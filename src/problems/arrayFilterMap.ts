type Person = {
  name: string;
  age: number;
  gender: "male" | "female";
};

const people: Person[] = [
  { name: "Ali", age: 25, gender: "male" },
  { name: "Sara", age: 22, gender: "female" },
  { name: "John", age: 30, gender: "male" },
];

const maleNames = people
  .filter((person) => person.gender !== "female")
  .map((person) => person.name);

console.log("1️⃣ Male Names:", maleNames);
