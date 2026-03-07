//Method overloading and contructor overloading

//constructor overloading is not directly supported in TypeScript, but we can achieve similar functionality using optional parameters or by using a single constructor with different parameter combinations.
// Method overloading, on the other hand, allows us to define multiple methods with the same name but different parameter types or counts.

class constructorDemo {
  constructor();
  constructor(name: string);
  constructor(name: string, age: number);
  constructor(name?: string, age?: number) {
    //it resembles the default constructor, but it can handle different parameter combinations based on the provided arguments when creating an instance of the class.
    if (name && age) {
      console.log(`Constructor with name and age: ${name}, ${age}`);
    }
    else{
      console.log("Default constructor");
    }
  }


  //Method overloading example
  //Method overloading allows us to define multiple methods with the same name but different parameter types or counts. In TypeScript, we can achieve method overloading by defining multiple method signatures and then providing a single implementation that handles all the cases.
  methodOverload(name: string): string;
  methodOverload(name: string, age: number): string;
  methodOverload(name: string, age?: number): string {
    if (age !== undefined) {
      return `Name: ${name}, Age: ${age}`;
    }
    return `Name: ${name}`; //this will validate 3 implementations of the method, but it will execute only one implementation based on the provided arguments when calling the method.
  }
}

let con = new constructorDemo(); // Output: Default constructor
let con1 = new constructorDemo("Alice"); // Output: Default constructor
let con2 = new constructorDemo("Bob", 30); // Output: Constructor with name and age: Bob, 30



console.log(con.methodOverload("Alice")); // Output: Name: Alice
console.log(con.methodOverload("Bob", 30)); // Output: Name: Bob, Age: 30  

