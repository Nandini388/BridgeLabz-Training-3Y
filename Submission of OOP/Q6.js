"use strict";

const products = [
  { id: 1, name: "Keyboard", category: "Electronics", price: 80, stock: 3 },
  { id: 2, name: "Desk", category: "Furniture", price: 220, stock: 7 },
  { id: 3, name: "Mouse", category: "Electronics", price: 35, stock: 12 },
  { id: 4, name: "Chair", category: "Furniture", price: 145, stock: 2 },
  { id: 5, name: "Notebook", category: "Stationery", price: 4, stock: 30 }
];

function getLowStockProducts(inventory, threshold = 5) {
  return inventory.filter((product) => product.stock < threshold);
}

function sortProductsByPrice(inventory) {
  // Sort a copy so the original inventory order is preserved.
  return [...inventory].sort((first, second) => first.price - second.price);
}

function calculateTotalInventoryValue(inventory) {
  return inventory.reduce(
    (total, product) => total + product.price * product.stock,
    0
  );
}

function groupByCategory(inventory) {
  return inventory.reduce((groups, product) => {
    if (!groups[product.category]) groups[product.category] = [];
    groups[product.category].push(product);
    return groups;
  }, {});
}

console.log("Low-stock products:");
console.table(getLowStockProducts(products));

console.log("Products sorted by price:");
console.table(sortProductsByPrice(products));

console.log(
  `Total inventory value: $${calculateTotalInventoryValue(products).toFixed(2)}`
);

console.log("Products grouped by category:");
for (const [category, categoryProducts] of Object.entries(groupByCategory(products))) {
  console.log(`${category}: ${categoryProducts.map((product) => product.name).join(", ")}`);
}
