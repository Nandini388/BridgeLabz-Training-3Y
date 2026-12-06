"use strict";

function Product(name, price) {
  this.name = name;
  this.price = price;
}

// Shared prototype method applies the discount calculation for every product.
Product.prototype.applyDiscount = function (percent) {
  if (!Number.isFinite(percent) || percent < 0 || percent > 100) {
    throw new Error("Discount must be between 0 and 100 percent.");
  }
  return this.price * (1 - percent / 100);
};

const products = [
  new Product("Keyboard", 80),
  new Product("Monitor", 240),
  new Product("Mouse", 35)
];
const discounts = [10, 15, 5];

products.forEach((product, index) => {
  const discountedPrice = product.applyDiscount(discounts[index]);
  console.log(
    `${product.name}: $${product.price.toFixed(2)} less ${discounts[index]}% = $${discountedPrice.toFixed(2)}`
  );
});

// Abstraction keeps the discount formula inside applyDiscount(); callers only
// provide the percentage and don't repeat the calculation.
