# 🍔 Format Messy Orders

A JavaScript function that parses messy order strings and returns properly formatted orders sorted by menu priority.

## 📋 Description

This project solves the problem of messy order inputs from cashiers who don't use proper capitalization or spacing. The `formatOrder` function takes a concatenated lowercase string of menu items and returns a clean, properly formatted order string with items capitalized, separated by spaces, and ordered according to the menu.

## 🚀 How to Run

### Prerequisites

- Node.js installed on your system

### Running the Project

1. Navigate to the project directory:

```bash
cd format-messy-orders
```

2. Run the script:

```bash
node formatOrder.js
```

This will execute all test cases and display the formatted orders in the console.

### Using the Function in Your Code

```javascript
const formatOrder = require("./formatOrder");

const result = formatOrder("milkshakepizzachicken");
console.log(result); // "Chicken Pizza Milkshake"
```

## 📝 Menu Order

The function respects the following menu order:

1. Burger
2. Fries
3. Chicken
4. Pizza
5. Sandwich
6. Onionrings
7. Milkshake
8. Coke

## 🧪 Example Usage

```javascript
formatOrder("milkshakepizzachickenfriescokeburgerpizzasandwichmilkshakepizza");
// Output: "Burger Fries Chicken Pizza Pizza Pizza Sandwich Milkshake Milkshake Coke"

formatOrder("pizzapizzapizza");
// Output: "Pizza Pizza Pizza"

formatOrder("cokecokecoke");
// Output: "Coke Coke Coke"
```

## 📂 Project Structure

```
format-messy-orders/
├── CHALLENGE.md     # Original challenge description
├── formatOrder.js   # Main implementation with test cases
└── README.md        # This file
```

## 🔧 How It Works

1. Parses the input string character by character
2. Matches menu items from the concatenated string
3. Counts occurrences of each item
4. Sorts items according to menu order
5. Returns formatted string with proper capitalization and spacing
