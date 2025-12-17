console.log("Hello, World!");

//run command: node .\Test.ts (this command is used to run ts file directly using node without compiling to js)
let std = 10; //node will execute this without error(by node we also can run ts files directly) - this has compile time error but runs fine
std = "Ten"; //node will execute this without error
//run command: node .\Test.ts
//let sec: String = 10; //this will throw error in TS due to type safety while executing in node command line
//age = "Ten"; //produces error in TS due to type safety
console.log(std);

//type/datatype
let isStudent: boolean = true; //datatype: boolean
//Annnotation - explicitly specifying the datatype(: datatype)
let studentName: string = "John Doe";
//type inference - TS infers the datatype based on the assigned value
let typeInferredName = "Jane Doe"; //inferred as string automatically by the TS compiler

//Primitive data types(Built-in types/datatypes) - store single values
let studentId: number = 12345; //number datatype represents both integers and floating-point numbers
let studentName2: string = "Alice"; //string datatype represents text values, can be enclosed in single or double quotes or backticks(``)
let isPresent: boolean = false;
let nullValue: null = null;
let undefinedValue: undefined = undefined;
let AnyValue: any = "Could be anything"; //has no type safety
AnyValue = 42;
AnyValue = true;
let unionType: string | number; //can hold either string or number also can add another type using |
unionType = "A string value";
unionType = 100;
function logMessage(message: string): void {
  //void datatype represents absence of any value
  console.log(message);
}
logMessage("This is a log message.");

//Non-primitive data types - store multiple values
//arrays
let studentAges: number[] = [20, 21, 22];
//classes
class Student {
  id: number;
  name: string;
  constructor(id: number, name: string) {
    this.id = id;
    this.name = name;
  }
  getDetails(): string {
    return `ID: ${this.id}, Name: ${this.name}`;
  }
}
//functions
function getStudentInfo(id: number): string {
  return `Student ID: ${id}, Name: ${studentName}, Age: ${studentAges}`;
}
console.log(getStudentInfo(1));
//interface
interface IStudent {
  id: number;
  name: string;
  getDetails(): string;
}
//Tuples, etc.
let studentTuple: [number, string] = [1, "Alice"];

let student1: Student = new Student(1, "Bob");
console.log(student1.getDetails());
let address: [string, number] = ["123 Main St", 101];
enum Color {
  Red,
  Green,
  Blue,
}
let favoriteColor: Color = Color.Green;
let randomValue: any = 10;
randomValue = "A string now";
randomValue = true;
