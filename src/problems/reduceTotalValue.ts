type Product = {
  quantity: number;
  price: number;
};

const products: Product[] = [
  { quantity: 2, price: 100 },
  { quantity: 3, price: 50 },
  { quantity: 1, price: 200 },
];

const totalValue = products.reduce(
  (total, item) => total + item.quantity * item.price,
  0
);

console.log("🔟 Total Value:", totalValue);
