//interface - An interface in TypeScript is a way to define the structure of an object. It specifies the properties and abstract methods that an object should have, without providing any implementation details. Interfaces are used to enforce a contract on the shape of an object, ensuring that it adheres to a specific structure.
//Interfaces can be used to define the shape of objects, function types, and even classes. They are a powerful tool for creating reusable and maintainable code in TypeScript.

//NOTE: Interfaces can be implemented by classes, which means that a class can declare that it implements an interface, and then it must provide an implementation for all the properties and methods defined in that interface.
//NOTE: Interfaces can also extend other interfaces, allowing you to create complex types by combining multiple interfaces together.
//NOTE: In TypeScript, interfaces are purely a compile-time construct and do not exist at runtime. They are used for type checking and do not generate any JavaScript code.
//NOTE: Interfaces can be used to define the shape of objects, function types, and even classes. They are a powerful tool for creating reusable and maintainable code in TypeScript.
//NOTE: When defining an interface, you can use optional properties (denoted by the ? symbol) to indicate that a property is not required. This allows for more flexibility when creating objects that implement the interface.
//NOTE: Readonly properties in interfaces can only be assigned a value during initialization or in the constructor of a class that implements the interface. Once assigned, they cannot be modified, providing immutability to those properties.
//NOTE: Interface use only private and protected access modifiers not public, as they are meant to define the shape of an object rather than its implementation details.
//NOTE: interface cannot be instantiated directly, but it can be implemented by classes or used as a type for variables and function parameters to ensure that they adhere to the defined structure.
//NOTE: Multiple inheritance is not allowed in classes, but interfaces can extend multiple interfaces, allowing for more flexible and reusable code design.
interface Person {
  name: string;
  age: number;
  department?: string; // Optional property
  readonly book: string; // Readonly property
  greet(): void;
}
// Example of an object that implements the Person interface
let employee3: Person = {
  name: "Harry Potter",
  age: 27,
  department: "Sales",
  book: "Feminism for Dummies",
  greet() {
    console.log(
      `Hello, my name is ${this.name} and I am ${this.age} years old. I work in the ${this.department} department and I am reading ${this.book} .`,
    );
  },
};

console.log(employee3.name); // Output: Harry Potter
console.log(employee3.age); // Output: 27
employee3.greet(); // Output: Hello, my name is Harry Potter and I am 27 years old. I work in the Sales department.

// Example of a class that implements the Person interface
class Employee implements Person {
  name: string;
  age: number;
  department?: string;
  book: string;

  constructor(name: string, age: number, department?: string, book?: string) {
    this.name = name;
    this.age = age;
    this.department = department;
    this.book = book || "No book";
  }
  greet() {
    console.log(
      `Hello, my name is ${this.name} and I am ${this.age} years old. I work in the ${this.department || "unknown"} department and I am reading ${this.book} .`,
    );
  }
}

const employee1 = new Employee(
  "John Doe",
  30,
  "Engineering",
  "The Great Gatsby",
);
employee1.greet(); // Output: Hello, my name is John Doe and I am 30 years old. I work in the Engineering department and I am reading The Great Gatsby .

//example of interface extending another interface
interface EmployeeDetails extends Person {
  //static employeeId: number; //cannot use static in interface
  employeeId: number;
  position: string;
}

const employeeExtend: EmployeeDetails = {
  name: "Jane Doe",
  age: 28,
  department: "Marketing",
  book: "To Kill a Mockingbird",
  employeeId: 12345,
  position: "Senior Marketing Manager",
  greet() {
    console.log(
      `Hello, my name is ${this.name} and I am ${this.age} years old. I work in the ${this.department} department as a ${this.position} and I am reading ${this.book} .`,
    );
  },
};
console.log(`My name after extending: ${employeeExtend.name}`); // Output: My name after extending: Jane Doe
employeeExtend.greet(); // Output: Hello, my name is Jane Doe and I am 28 years old. I work in the Marketing department as a Senior Marketing Manager and I am reading To Kill a Mockingbird .
