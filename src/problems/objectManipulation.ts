type Book = {
  title: string;
  author: string;
  year: number;
};

const books: Book[] = [
  { title: "Clean Code", author: "Robert C. Martin", year: 2008 },
  { title: "JavaScript Patterns", author: "Stoyan Stefanov", year: 2010 },
];

function getBookTitles(arr: Book[]): string[] {
  return arr.map((book) => book.title);
}

console.log(getBookTitles(books));
