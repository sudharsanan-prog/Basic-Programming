//Operators
let a: number = 10,
  b: number = 5; //trailing commas to declare multiple variables
console.log("Addition:", a + b);
console.log("Subtraction:", a - b);
console.log("Multiplication:", a * b);
console.log("Division:", a / b);
console.log("Modulus:", a % b);
console.log("Exponentiation:", a ** b); //10 to the power of 5

//Comparison Operators/relational operators
console.log("Equal:", a == b);
console.log("Not Equal:", a != b);
console.log("Strict Equal:", a === b);
console.log("Strict Not Equal:", a !== b);
console.log("Greater Than:", a > b);
console.log("Less Than:", a < b);
console.log("Greater Than or Equal To:", a >= b);
console.log("Less Than or Equal To:", a <= b);

//Logical Operators
console.log("Logical AND:", a > 5 && b < 10);
console.log("Logical OR:", a > 5 || b > 10);
console.log("Logical NOT:", !(a > 5));

//Assignment Operators
let c: number = a;
c += b; //c = c + b
console.log("c after += :", c);
c -= b; //c = c - b
console.log("c after -= :", c);
c *= b; //c = c * b
console.log("c after *= :", c);
c /= b; //c = c / b
console.log("c after /= :", c);
c %= b; //c = c % b
console.log("c after %= :", c);
//Increment and Decrement Operators
console.log("Increment a:", ++a); //pre-increment
console.log("Decrement b:", --b); //pre-decrement
console.log("Post-Increment a:", a++); //post-increment
console.log("Post-Decrement b:", b--); //post-decrement
console.log("a after Post-Increment:", a);
console.log("b after Post-Decrement:", b);

//Ternary Operator
let max: number = a > b ? a : b;
console.log("Maximum value between a and b:", max);

//Typeof Operator
console.log("Type of a:", typeof a);
console.log("Type of b:", typeof b);
console.log("Type of max:", typeof max);

//Bitwise Operators
console.log("Bitwise AND:", a & b);
console.log("Bitwise OR:", a | b);
console.log("Bitwise XOR:", a ^ b);
console.log("Bitwise NOT of a:", ~a);
console.log("Left Shift a by 1:", a << 1);
console.log("Right Shift a by 1:", a >> 1);
console.log("Zero Fill Right Shift a by 1:", a >>> 1);
//Nullish Coalescing Operator
let undefinedValue: number | null = null;
let defaultValue: number = 100;
let result: number = undefinedValue ?? defaultValue;
console.log("Result using Nullish Coalescing Operator:", result);

//Optional Chaining Operator
interface Person {
  name: string;
  age?: number;
  address?: {
    street?: string;
    city?: string;
  };
}

//Type Conversion Operators
let numString: string = "123";
let convertedNumber: number = Number(numString);
console.log("Converted Number:", convertedNumber);

let num: number = 456;
let convertedString: string = String(num);
console.log("Converted String:", convertedString);

let boolValue: boolean = true;
let convertedBoolString: string = String(boolValue);
console.log("Converted Boolean to String:", convertedBoolString);

//Using Unary Plus for conversion
let anotherNumString: string = "789";
let anotherConvertedNumber: number = +anotherNumString;
console.log(
  "Another Converted Number using Unary Plus:",
  anotherConvertedNumber
);

//Using Unary Minus for conversion
let negativeConvertedNumber: number = -anotherNumString;
console.log(
  "Negative Converted Number using Unary Minus:",
  negativeConvertedNumber
);

//Using Bitwise NOT for conversion
let bitwiseNotConvertedNumber: number = ~~anotherNumString;
console.log("Bitwise NOT Converted Number:", bitwiseNotConvertedNumber);

//Using parseInt and parseFloat for conversion
let floatString: string = "123.45";
let parsedInteger: number = parseInt(floatString);
let parsedFloat: number = parseFloat(floatString);
console.log("Parsed Integer:", parsedInteger);
console.log("Parsed Float:", parsedFloat);
