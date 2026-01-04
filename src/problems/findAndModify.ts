type User = {
  name: string;
  age: number;
};

const users: User[] = [
  { name: "Mahabub", age: 25 },
  { name: "Ali", age: 30 },
];

function updateAge(arr: User[], personName: string, newAge: number): User[] {
  return arr.map((user) =>
    user.name === personName ? { ...user, age: newAge } : user
  );
}

console.log(updateAge(users, "Mahabub", 27));
