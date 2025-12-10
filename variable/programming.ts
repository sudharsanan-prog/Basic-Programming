console.log("Hello, World!");
console.log(add(2, 3));

//scope demonstration
{
  var globalVar = "I am a global variable";
  let blockLet = "I am a block-scoped variable";
  const blockConst = "I am a block-scoped constant";
}
console.log(globalVar); //accessible
//console.log(blockLet); //Error: blockLet is not defined
//console.log(blockConst); //Error: blockConst is not defined

//declaration and assignment
function add(a: number, b: number): number {
  let sum; //declaration

  sum = a + b; //assignment
  return sum;
}
console.log("Addition complete.");

//redeclaration
//var allows redeclaration
var x = 10;
var x = 20; //allowed
console.log(x); //20

//reinitialization
var y = 30;
y = 40; //allowed
console.log(y); //40

let m = 50;
//let m = 60; //not allowed, throws error
m = 60; //allowed
console.log(m); //60

const z = 70;
//const z = 80; //not allowed, throws error
//z = 80; //not allowed, throws error
console.log(z); //70

//Hoisting
console.log(hoistedVar); //undefined due to hoisting
var hoistedVar = "I am hoisted";

//console.log(notHoistedLet); //Error: Cannot access 'notHoistedLet' before initialization
let notHoistedLet = "I am not hoisted";

//console.log(notHoistedConst); //Error: Cannot access 'notHoistedConst' before initialization
const notHoistedConst = "I am also not hoisted";
