const prompt = require("prompt-sync")();
const { addItem, removeItem, viewList } = require("./shoppingList");

const showMenu = () => {
  let isRunning = true;

  while (isRunning) {
    console.log("\nMenu:");
    console.log("1. Add Item");
    console.log("2. Remove Item");
    console.log("3. View List");
    console.log("4. Exit");

    const choice = prompt("Choose an action (1-4): ").trim();

    if (choice === "1") {
      const name = prompt("Enter item name: ").trim();
      const quantity = Number(prompt("Enter quantity: "));
      const price = Number(prompt("Enter price per item: "));

      if (
        !name ||
        quantity <= 0 ||
        price <= 0 ||
        isNaN(quantity) ||
        isNaN(price)
      ) {
        console.log("Invalid input. Please try again.");
      } else {
        addItem(name, quantity, price);
        console.log(`Added ${quantity} ${name} at $${price.toFixed(2)} each.`);
      }
    } else if (choice === "2") {
      const name = prompt("Enter item name to remove: ").trim();
      const quantity = Number(prompt("Enter quantity to remove: "));

      if (!name || quantity <= 0 || isNaN(quantity)) {
        console.log("Invalid input.");
      } else {
        removeItem(name, quantity);
      }
    } else if (choice === "3") {
      viewList();
    } else if (choice === "4") {
      isRunning = false;
    } else {
      console.log("Invalid choice. Please enter 1–4.");
    }
  }
};

module.exports = { showMenu };
