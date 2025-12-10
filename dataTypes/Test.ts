console.log("Hello, World!");

//run command: node .\Test.ts (this command is used to run ts file directly using node without compiling to js)
let std = 10; //node will execute this without error(by node we also can run ts files directly) - this has compile time error but runs fine
std = "Ten"; //node will execute this without error
//run command: node .\Test.ts
//let sec: String = 10; //this will throw error in TS due to type safety while executing in node command line
//age = "Ten"; //produces error in TS due to type safety
console.log(std);

//type/datatype
let isStudent: boolean = true;
let studentName: string = "John Doe";
let studentAge: number = 21;
let marks: number[] = [85, 90, 78];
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
function getStudentInfo(id: number): string {
  return `Student ID: ${id}, Name: ${studentName}, Age: ${studentAge}`;
}
console.log(getStudentInfo(1));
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
