//Object Oriented Programming (OOP) Concepts in TypeScript
//definition - An object is a collection of properties, where each property is defined as a key-value pair. Objects are used to store and manage related data and functionality in a structured way.
//Objects can contain primitive data types, arrays, functions, and even other objects as their properties and its behavior.
//but Object is a non-primitive data type which allows us to store multiple values in a single variable.


//different ways to create objects in TypeScript
//1. Object Literal Notation\ defining object without type  - can be used in TypeScript and JavaScript
let car = { 
  make: "Toyota",
  model: "Camry",
  year: 2020
};
console.log("Car Object:", car);

//2. Using the Object Constructor \ using objects with type - can be used in TypeScript and JavaScript
let person = new Object(); //can only define type for that particular object not methods or reusable
person.objName = "John Doe";
person.ObjAge = 30;
console.log("Person Object:", person);
//or
let employee: object =  { empName: "Alice", empId: 101, empDept: "HR" };
console.log("Employee Object:",employee);

//3. Using a Class (ES6 and TypeScript) - can be used in TypeScript and JavaScript
class Animal {
  species: string;
  age: number;
    constructor(species: string, age: number) {
      this.species = species;
      this.age = age;
    }
}

let dog = new Animal("Dog", 5);
console.log("Animal Object:", dog);

//4. Inline type definition for object - Can be used only in TypeScript not in JavaScript
let book: { title: string; author: string; pages: number } = {
  title: "TypeScript Handbook",     
  author: "TypeScript Team",
  pages: 400
};
console.log("Book Object:", book);

//5. Using Interface to define object structure - can be used only in TypeScript not in JavaScript
interface Laptop {
  brand: string;
  model: string;
  price: number;
}
let myLaptop: Laptop = {
  brand: "Dell",
  model: "XPS 13",
  price: 1200
};
console.log("Laptop Object:", myLaptop);

//6. using type alias to define object structure - can be used only in TypeScript and not in JavaScript
type Smartphone = { //this object type can be reused in multiple variables
  brand: string;
  model: string;
  price: number;
  getDetails: () => string;
};
let mySmartphone: Smartphone = {
  brand: "Apple",
  model: "iPhone 12",
  price: 1000,
  getDetails: function(){
    return `${this.brand} ${this.model} costs $${this.price}`; //this method refers to the current object in the block scope
  }
};
console.log("Smartphone Object:", mySmartphone.getDetails());


//type can be used in multiple situations
type personalInformation = {
    name: string;
    age: number;
}
type contactInformation = {
    email:string;
    contact: number;
}

type employeeInformation = personalInformation & contactInformation; //using intersection to combine multiple types into one

//definition of object using the combined type alias
let employee1:employeeInformation = {
    name: "John Wick",
    age: 28,
    email:"johnwick@example.com",
    contact: 9876543210
}

console.log(`Employee Information: 
  Name - ${employee1.name}
  Age - ${employee1.age}
  Email - ${employee1.email}
  Contact - ${employee1.contact}
`);


//if we want to access with another method in aliases we can easily use the Smartphone type to create another object of the same structure
let anotherSmartphone: Smartphone = {
  brand: "Samsung",
  model: "Galaxy S21",
    price: 900,
    getDetails:function(){
        return `${this.brand} ${this.model} buying costs ${this.price}`;
    }
};
console.log("Another Smartphone Object:", anotherSmartphone.getDetails());
//another method of calling
console.log("Smartphone Object by another method:", mySmartphone['getDetails']());
console.log("Smartphone Model using dot notation:", mySmartphone.model);
console.log("Smartphone Brand using bracket notation:", mySmartphone['brand']);

//In TypeScript and JavaScript, classes are blueprints for creating objects. They encapsulate data for the object and methods to manipulate that data.
