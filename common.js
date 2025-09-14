
// Task 1: Create the Order System
let orders = [
  ["Latte", "Tea", "Espresso"],       // Drinks
  ["Croissant", "Muffin", "Bagel"]    // Pastries
];

// Task 2: Log the number of drinks and pastries
console.log("Number of drinks:", orders[0].length);
console.log("Number of pastries:", orders[1].length);

// Task 3: Access Orders Using Bracket Notation
console.log("First drink:", orders[0][0]);      // Latte
console.log("Last pastry:", orders[1][2]);      // Bagel
console.log("Second drink:", orders[0][1]);     // Tea
console.log("First pastry:", orders[1][0]);     // Croissant
console.log("Third drink:", orders[0][2]);      // Espresso
console.log("Second pastry:", orders[1][1]);    // Muffin

// Task 4: Access Orders Dynamically with Variables
let drinkIndex = 2;   // third drink
let pastryIndex = 1;  // second pastry
console.log("Selected drink:", orders[0][drinkIndex]);  
console.log("Selected pastry:", orders[1][pastryIndex]);

// Task 5: Loop through drinks dynamically
console.log("All drinks:");
for (let i = 0; i < orders[0].length; i++) {
  console.log(orders[0][i]);
}

// Task 6: Add a new order & track length
orders[0].push("Flat White");  // add new drink
console.log("Updated drinks list:", orders[0]);
console.log("Updated number of drinks:", orders[0].length);

// Use variables to access dynamically
let newDrinkIndex = orders[0].length - 1; // last added drink
let newPastryIndex = 2; // still Bagel
console.log("Dynamic drink:", orders[0][newDrinkIndex]);  
console.log("Dynamic pastry:", orders[1][newPastryIndex]);

