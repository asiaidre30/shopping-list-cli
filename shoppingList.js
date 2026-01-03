const shoppingList = [];

const addItem = (name, quantity, price) => {
  shoppingList.push({
    name: name.toLowerCase(),
    quantity,
    price,
  });
};

const removeItem = (name, quantityToRemove) => {
  const item = shoppingList.find((item) => item.name === name.toLowerCase());

  if (!item) {
    console.log("Item not found.");
    return;
  }

  if (quantityToRemove >= item.quantity) {
    const index = shoppingList.indexOf(item);
    shoppingList.splice(index, 1);
    console.log(`Removed all ${name} from your shopping list.`);
  } else {
    item.quantity -= quantityToRemove;
    console.log(`Removed ${quantityToRemove} ${name}.`);
  }
};

const viewList = () => {
  if (shoppingList.length === 0) {
    console.log("\nYour shopping list is empty.");
    return;
  }

  console.log("\nYour Shopping List:");

  shoppingList.forEach((item) => {
    const totalPrice = item.quantity * item.price;
    console.log(`- ${item.quantity} ${item.name}: $${totalPrice.toFixed(2)}`);
  });

  const totalItems = shoppingList.reduce((sum, item) => sum + item.quantity, 0);

  const totalPrice = shoppingList.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0
  );

  console.log(`\nTotal Items: ${totalItems}`);
  console.log(`Total Price: $${totalPrice.toFixed(2)}`);
};

module.exports = {
  addItem,
  removeItem,
  viewList,
};
