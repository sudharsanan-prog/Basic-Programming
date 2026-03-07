//1. class definition - A class is a blueprint for creating objects with specific properties and methods. It defines the structure and behavior of the objects that can be created from it.
//2. class declaration - A class is declared using the 'class' keyword followed by the class name and a pair of curly braces that contain the class body.
//3. constructor - A special method called 'constructor' is used to initialize the properties of an object when it is created from a class.
//4. properties - Properties are variables that hold data associated with an object. They define the characteristics of the object.
//5. methods - Methods are functions defined within a class that describe the behaviors or actions that an object can perform.

class Student {
  //Properties
  readonly id: number; //once readonly property is assigned a value, it cannot be changed
  name: string; //regular property, it can be changed after being assigned a value
  email?: string; //optional property, it may or may not be present in an object of the Student class
  //schoolName: string = "ABC High School"; //default property, it will have a default value of "ABC High School" if not provided during object creation
  //Static property/method - Static members belong to the class itself rather than to any specific instance of the class. They can be accessed using the class name without creating an instance of the class. Static members are shared among all instances of the class, meaning that they have the same value for all instances.
  //static property can be modified by the class itself or by any instance of the class, but it is shared among all instances. This means that if one instance modifies the static property, it will affect all other instances that access that property.
  static schoolName: string = "ABC High School"; //static property, it is shared among all instances of the Student class and can be accessed using the class name rather than the instance name
  //Constructor
  constructor(id: number, name: string, email?: string) {
    //the schoolName parameter has a default value, so it is optional when creating an instance of the Student class
    //optional parameter email is included in the constructor, but it can be omitted when creating an instance of the Student class
    //Optional needs to be entered in the properties as well as the constructor, otherwise it will be required when creating an instance of the Student class
    //if the email is not passed it will automatically assigned to a value called undefined.
    this.id = id;
    this.name = name;
    //this.schoolName = schoolName;
    this.email = email;
  }

  //Methods
  getStudentInfo(): string {
    //this method returns a string that contains the student's ID, name, email (if provided), and school name. It uses a ternary operator to check if the email property is defined and includes it in the output accordingly.
    //Student can be accessed using the class name because it is a static property, and it is shared among all instances of the Student class. This means that all instances of the Student class will have the same value for the schoolName property, which is "ABC High School" in this case.
    return `Student ID: ${this.id}, Name: ${this.name}, Email: ${this.email ? this.email : "N/A"}, School: ${Student.schoolName}`; //if email is provided it will return the email, otherwise it will return "N/A"
  }
}

//Object Creation - Objects are created from classes using the 'new' keyword followed by the class name and parentheses that may include arguments for the constructor. Each object created from a class is an instance of that class, and it can have its own unique values for the properties defined in the class.
//all creating objects have different values for the properties defined in the class, but they share the same structure and behavior as defined by the class.
//if a property needs to be in all object, it can be defined as a static property, which is shared among all instances of the class. Static properties are accessed using the class name rather than the instance name.
let student1 = new Student(1, "John Doe", "john.doe@example.com");
console.log(student1.getStudentInfo()); // Output: Student ID: 1, Name: John Doe, Email: john.doe@example.com
//In order to alter the property we need to use the student object only to change the name property, but we cannot change the id property because it is declared as readonly.
student1.name = "Will Smith"; // This line will successfully change the name property of student1 to "Will Smith".
console.log(student1.getStudentInfo()); // Output: Student ID: 1, Name: Will Smith, Email:
//student1.id = 2; // Error: Cannot assign to 'id' because it is a read-only property. This line will cause a compile-time error because 'id' is declared as a readonly property in the Student class.

//Class Definition
class Person {
  //Properties
  name: string;
  age: number;

  //Constructor
  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
  //Methods
  greet(): string {
    return `Hello, my name is ${this.name} and I am ${this.age} years old.`;
  }

  changeSchoolName(newSchoolName: String): void {}
}

//Creating an instance of the Person class
let person1 = new Person("Alice", 30);
console.log(person1.greet()); // Output: Hello, my name is Alice and I am 30 years old.

//Creating another instance of the Person class
let person2 = new Person("Bob", 25);
console.log(person2.greet()); // Output: Hello, my name is Bob and I am 25 years old.

//Creating a class with a method that calculates the year of birth based on the age
class PersonWithBirthYear {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  getBirthYear(): number {
    const currentYear = new Date().getFullYear();
    return currentYear - this.age;
  }
}

//Creating an instance of the PersonWithBirthYear class
let person3 = new PersonWithBirthYear("Charlie", 40);
console.log(`${person3.name} was born in the year ${person3.getBirthYear()}.`); // Output: Charlie was born in the year 1984.
