//Types of Functions in TypeScript

//Function Declaration  - Named Function
function addition(a: number, b: number): number {
  return a + b;
}
console.log("Function Declaration - Add:", addition(5, 10));

//Function Expression - Anonymous Function assigned to a variable
const subtract = function (a: number, b: number): number {
  return a - b;
};
console.log("Function Expression - Subtract:", subtract(10, 5));

//Arrow Function - Shorter syntax for function expressions
const multiply = (a: number, b: number): number => {
  return a * b;
};

console.log("Arrow Function - Multiply:", multiply(5, 10));

//Optional Parameters  - Parameters that may or may not be provided
function greet(name: string, greeting?: string): string {
  return greeting ? `${greeting}, ${name}!` : `Hello, ${name}!`;
}
console.log("Optional Parameters - Greet:", greet("Alice"));
console.log(
  "Optional Parameters - Greet with custom greeting:",
  greet("Bob", "Hi")
);

//Default Parameters - Parameters with default values
function power(base: number, exponent: number = 2): number {
  return Math.pow(base, exponent);
}
console.log("Default Parameters - Power:", power(5));
console.log("Default Parameters - Power with custom exponent:", power(5, 3));

//Rest Parameters - Function that accepts variable number of arguments
function sum(...numbers: number[]): number {
  return numbers.reduce((acc, curr) => acc + curr, 0);
}
console.log("Rest Parameters - Sum:", sum(1, 2, 3, 4, 5));

//Function Overloading - Multiple function signatures
function combine(a: string, b: string): string;
function combine(a: number, b: number): number;
function combine(a: string | number, b: string | number): string | number {
  if (typeof a === "string" && typeof b === "string") {
    return a + b;
  } else if (typeof a === "number" && typeof b === "number") {
    return a * b;
  } else {
    throw new Error("Incompatible types");
  }
}
console.log(
  "Function Overloading - Combine strings:",
  combine("Hello, ", "World!")
);
console.log("Function Overloading - Combine numbers:", combine(5, 10));
// console.log(
//   "Function Overloading - Combine incompatible types:",
//   combine("Hello", 5)
// ); // This will throw an error

//Immediately Invoked Function Expression (IIFE)
(function (message: string) {
  console.log("IIFE - Message:", message);
})("This is an immediately invoked function expression.");

//Anonymous Function - Function without a name
setTimeout(function () {
  console.log(
    "Anonymous Function - This message is from an anonymous function after 1 second."
  );
}, 1000);

//String Operators
let str1: string = "Hello, ";
let str2: string = "World!";
//let greeting: string = str1 + str2; //concatenation

console.log("String Operators - Greeting:", greeting); //Output: Hello, World!

//Callback Function - Function passed as an argument to another function
function fetchData(callback: (data: string) => void): void {
  setTimeout(() => {
    const data = "Fetched Data";
    callback(data);
  }, 1000);
}

fetchData((data: string) => {
  console.log("Callback Function - Data received:", data);
});

//Higher-Order Function - Function that returns another function or takes a function as an argument
function operateOnNumbers(a: number, b: number): number {
  return a * b;
}
console.log(
  "Higher-Order Function - Operate on numbers:",
  operateOnNumbers(5, 10)
);

//Recursive Function - Function that calls itself
function factorial(n: number): number {
  if (n <= 1) {
    return 1;
  }
  return n * factorial(n - 1);
}

console.log("Recursive Function - Factorial of 5:", factorial(5));

//Anonymous Recursive Function (Using IIFE) - Function that calls itself without a name
const fibonacci = (function f(n: number): number {
  if (n <= 1) {
    return n;
  }
  return f(n - 1) + f(n - 2);
})(10);

console.log("Anonymous Recursive Function - Fibonacci of 10:", fibonacci);

//Closure - Function that retains access to its lexical scope
function outerFunction(outerVariable: string) {
  return function innerFunction(innerVariable: string): void {
    console.log(
      "Closure - Outer Variable:",
      outerVariable,
      "Inner Variable:",
      innerVariable
    );
  };
}
const newFunction = outerFunction("outside");
newFunction("inside");

//Generator Function - Function that can be exited and later re-entered
function* generatorFunction() {
  yield 1;
  yield 2;
  yield 3;
}
const generator = generatorFunction();
console.log("Generator Function - First yield:", generator.next().value);
console.log("Generator Function - Second yield:", generator.next().value);
console.log("Generator Function - Third yield:", generator.next().value);

//Async Function - Function that returns a Promise
async function asyncFunction(): Promise<string> {
  return "Async Function - Data fetched asynchronously.";
}
// //Using Optional Chaining Operator
// let person: Person = { name: "John" };
// console.log(
//   "Person's age using Optional Chaining:",
//   person.age ?? "Age not provided"
// );
// console.log(
//   "Person's street using Optional Chaining:",
//   person.address?.street ?? "Street not provided"
// );

// // Using the async function
// asyncFunction().then((message) => console.log(message));
// person.age ?? "Age not provided";

// console.log(
//   "Person's street using Optional Chaining:",
//   person.address?.street ?? "Street not provided"
// );

// //Adding address to person
// person.address = { street: "123 Main St", city: "New York" };
// console.log(
//   "Person's street after adding address:",
//   person.address?.street ?? "Street not provided"
// );



