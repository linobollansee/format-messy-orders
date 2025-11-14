🍔 Format Messy Orders
Some new cashiers don’t capitalize or use spaces!
The kitchen staff want the orders returned as a properly formatted string, with each item:

Capitalized
Separated by spaces
Ordered according to the menu (not input order)
📋 Menu Order
Burger
Fries
Chicken
Pizza
Sandwich
Onionrings
Milkshake
Coke
✍️ Your Task
Write a function formatOrder(orderString) that parses the messy string and returns a clean order, respecting the menu order and proper formatting.

🧪 Test Data
formatOrder("milkshakepizzachickenfriescokeburgerpizzasandwichmilkshakepizza")
// "Burger Fries Chicken Pizza Pizza Pizza Sandwich Milkshake Milkshake Coke"

formatOrder("pizzapizzapizza")
// "Pizza Pizza Pizza"

formatOrder("burgerfriesburgerfriesburgerfries")
// "Burger Fries Burger Fries Burger Fries"

formatOrder("onionringsmilkshakeonionringsmilkshake")
// "Onionrings Onionrings Milkshake Milkshake"

formatOrder("cokecokecoke")
// "Coke Coke Coke"
