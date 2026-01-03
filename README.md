# Shopping list CLI application

## Description

This is a Interactive command-line Shopping List Manager built with Node.js.
Users can add items, remove items, and view their shopping list through a menu-driven interface. The application demonstrates core JavaScript Fundamentals, clean code organization and user input validation.

## Features

- Add items with name, quantity, and price.
- Removes items by name and quantity.
- View shopping list with total items and total price.
- Input validation and helpful error messages.
- Persistent menu loop until user exits.

---

## Technologies used

- JavaScript (Node.js)
- prompt-sync (for user input)

---

## Setup Instructions

1. **Clone the repository:**

```bash
git clone (repository url)
```

2.  **Navigate into the project folder**

```bash
cd shopping-list-cli
```

3. **Install dependencies**

```bash
npm install
```

4. **Run the application**

```bash
node index.js
```

### Usage Example

```text
Menu:
1. Add Item
2. Remove Item
3. View List
4. Exit
```

### Example

```text
Enter item name: apples
Enter quantity: 5
Enter price per item: 0.50
Added 5 apples at $0.50 each.
```

## Project structure 

```text
index.js        → Entry point
menu.js         → Menu loop and user interaction
shoppingList.js → Data and business logic
```
