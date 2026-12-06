"use strict";

const menu = [
  { name: "Burger", price: 8.5 },
  { name: "Salad", price: 6.25 },
  { name: "Soup", price: 4.75 }
];
const menuPrices = new Map(menu.map((item) => [item.name, item.price]));

function calculateBill(orderItems) {
  // map() validates each requested item and creates the list of prices.
  const priceList = orderItems.map((itemName) => {
    if (!menuPrices.has(itemName)) {
      throw new Error(`"${itemName}" is not on the menu.`);
    }
    return menuPrices.get(itemName);
  });

  // reduce() adds the prices into one bill total.
  return priceList.reduce((total, price) => total + price, 0);
}

try {
  const order = ["Burger", "Soup", "Salad"];
  console.log(`Order: ${order.join(", ")}`);
  console.log(`Total bill: $${calculateBill(order).toFixed(2)}`);

  const invalidOrder = ["Burger", "Pizza"];
  console.log(`Total bill: $${calculateBill(invalidOrder).toFixed(2)}`);
} catch (error) {
  console.error("Could not calculate the order:", error.message);
}
