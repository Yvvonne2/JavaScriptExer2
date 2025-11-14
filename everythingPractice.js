// TODO: Create a function called sum.
// The function will take in a parameter and calculate all the numbers from 0 -> the parameter.
// You must check if the parameter is an integer first before any calculation is made.
// If the parameter is not a number, return a message stating,
// “The value passed is not a number”.
// You are NOT allowed to use methods (!Number.isInteger(n)) or regex (.match(/cat/g)).

function sum(n) {
  // Check if n is an integer manually (no Number.isInteger)
  if (typeof n !== "number" || n % 1 !== 0) {
    return "The value passed is not a number";
  }

  let total = 0;
  for (let i = 0; i <= n; i++) {
    total += i;
  }
  return total;
}

// Test sum()
console.log("Sum (5):", sum(5)); // 15
console.log("Sum (10):", sum(10)); // 55
console.log("Sum ('hello'):", sum("hello")); // "The value passed is not a number"


// TODO: Create a function called factorial that takes in a number as a parameter.
// The function will print the factorial of the entered number (e.g., factorial(4) -> 4*3*2*1 = 24)

function factorial(num) {
  if (typeof num !== "number" || num < 0 || num % 1 !== 0) {
    return "Please enter a positive integer.";
  }

  let result = 1;
  for (let i = num; i >= 1; i--) {
    result *= i;
  }
  return result;
}

// Test factorial()
console.log("Factorial (4):", factorial(4)); // 24
console.log("Factorial (6):", factorial(6)); // 720


// TODO: Create a function called funkyMath
// If called with 2 arguments -> subtract first from second
// If called with 3 arguments -> add all 3
// If called with 4 arguments -> (arg1 + arg2) / (arg3 + arg4)

function funkyMath(...args) {
  if (args.length === 2) {
    return args[1] - args[0];
  } else if (args.length === 3) {
    return args[0] + args[1] + args[2];
  } else if (args.length === 4) {
    let firstPart = args[0] + args[1];
    let secondPart = args[2] + args[3];
    return firstPart / secondPart;
  } else {
    return "Invalid number of arguments.";
  }
}

// Test funkyMath()
console.log("funkyMath(8, 2):", funkyMath(8, 2)); // -6
console.log("funkyMath(1, 2, 3):", funkyMath(1, 2, 3)); // 6
console.log("funkyMath(8, 2, 3, 5):", funkyMath(8, 2, 3, 5)); // 10/8 = 1.25


// TODO: Create a loop that removes all odd numbers from the array
// and adds them to a new array. Bonus: arrange them from smallest to biggest.

let numbers = [1, 2, 33, 45, 6, 44];
let oddNumbers = [];

for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] % 2 !== 0) {
    oddNumbers.push(numbers[i]);
  }
}

oddNumbers.sort((a, b) => a - b);

console.log("Original Array:", numbers);
console.log("Odd Numbers Sorted:", oddNumbers); // [1, 33, 45]


// TODO: Create an object called ‘me’ with properties of
// first name, last name, age, favourite colour, dream car

let me = {
  firstName: "Yvvonne",
  lastName: "Mthiyane",
  age: 22,
  favouriteColour: "Pink",
  dreamCar: "Omoda C9"
};

// TODO: Add a new property and value of ‘favourite food’ to the object.
me.favouriteFood = "Pizza";

// TODO: Delete the age property from the object.
delete me.age;

console.log("Me Object:", me);
