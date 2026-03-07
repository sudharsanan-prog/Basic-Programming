//Access Modifiers -  Access modifiers in TypeScript control the visibility and accessibility of class members (properties and methods). There are three main access modifiers: public, private, and protected.
//public - The default access modifier. Members declared as public are accessible from anywhere in the code.
//private - Members declared as private are only accessible within the same class where they are declared. They cannot be accessed from outside the class or from child classes.
//protected - Members declared as protected are accessible within the same class and its child classes, but not from outside the class hierarchy.

//NOTE: Access modifiers help in encapsulating the data and controlling the visibility of class members, which is a fundamental principle of object-oriented programming.
//NOTE: In TypeScript, if no access modifier is specified, the member is considered public by default.
//note: Access modifiers can be applied to properties, methods, and constructors in TypeScript classes.
//note: TypeScript also supports the readonly modifier, which allows you to create read-only properties that can only be assigned a value during initialization or in the constructor.
//note: Access modifiers can be used in combination with other modifiers, such as static and abstract, to further control the behavior of class members.
//note: When using access modifiers, it's important to consider the design of your classes and how you want to expose or hide certain members to ensure proper encapsulation and maintainability of your code.
class modifiers {
  public name: string;
  private age: number;
  protected salary: number;

  constructor(name: string, age: number, salary: number) {
    this.name = name;
    this.age = age;
    this.salary = salary;
  }
}

//child class
class child extends modifiers {
  private employeeId: number;
  constructor(name: string, age: number, salary: number, employeeId: number) {
    super(name, age, salary);
    this.employeeId = employeeId;
  }

  displayInfo() {
    console.log(`Name: ${this.name}`);
    // console.log(`Age: ${this.age}`); // Error: Property 'age' is private and only accessible within class 'modifiers'.
    console.log(`Salary: ${this.salary}`); // Accessible (protected) within child class
    console.log(`Employee ID: ${this.employeeId}`);
  }
}

const employee = new modifiers("John Doe", 30, 50000);
console.log(employee.name); // Accessible (public)
// console.log(employee.age); // Error: Property 'age' is private and only accessible within class 'modifiers'.
// console.log(employee.salary); // Error: Property 'salary' is protected and only accessible within class 'modifiers' and its subclasses.

const employee2 = new child("Jane Doe", 28, 60000, 12345);
employee2.displayInfo(); // Accessible (public)
