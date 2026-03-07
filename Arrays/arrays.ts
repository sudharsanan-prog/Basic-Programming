//arrays
let numbers: number[] = [1, 2, 3, 4, 5];
console.log("Numbers Array:", numbers);

//adding elements
numbers.push(6); //can be pushed multiple numbers at at time
console.log("After pushing 6:", numbers);

//removing elements
let removedElement = numbers.pop(); //only removes the last element
console.log("After popping element:", numbers);
console.log("Removed Element:", removedElement); //pop will return the removed element

//accessing elements
console.log("First Element:", numbers[0]);
console.log("Third Element:", numbers[2]);

//length of array
console.log("Length of Array:", numbers.length);

//iterating over array
console.log("Iterating over array:");
for (let num of numbers) {
  console.log(num);
}

//array methods
let removeFirstNumber = numbers.shift(); //removes the first element from an array
console.log("After shifting element:", numbers);
console.log("Removed First Element:", removeFirstNumber);

let addFirstNumber = numbers.unshift(0); //adds one or more elements to the beginning of an array
console.log("After unshifting 0:", numbers);

let concatMethod = numbers.concat([7, 8, 9]); //concat method is used to merge two or more arrays
console.log("After concatenation:", concatMethod);

let slicedNumbers = numbers.slice(1, 4); //slice method returns a shallow copy of a portion of an array into a new array object
console.log("Sliced Numbers (index 1 to 3):", slicedNumbers); //also it will capture only index 1,2,3 not the 4th index

//array.splice(start, deleteCount, item1, item2, ...) - item is for adding the content
let splicedNumbers = numbers.splice(2, 2, 20, 30); //splice method changes the contents of an array by removing or replacing existing elements and/or adding new elements in place
console.log(
  "After splicing (removing 2 elements at index 2 and adding 20,30):",
  numbers,
);
console.log("Spliced Elements:", splicedNumbers); //can add or remove multiple elements
let spliceStrings = ["a", "b", "c", "d", "e"];
let splicedStrings = spliceStrings.splice(1, 3, "x", "y"); //removes 3 elements from index 1 and adds 'x' and 'y'
console.log("After splicing strings:", spliceStrings);
console.log("Spliced String Elements:", splicedStrings);

let includesNumber = numbers.includes(3); //includes method determines whether an array includes a certain value among its entries
console.log("Does numbers array include 3?", includesNumber); //if not type defined then it will automatically return to Boolean value

let toStringRepresentation = numbers.toString(); //toString method returns a string representing the specified array and its elements
console.log("String Representation of Numbers Array:", toStringRepresentation);

//Advanced array methods
//for each is a method that executes a provided function once for each array element
let forEachLoopSum = 0;
numbers.forEach((num) => {
  forEachLoopSum += num;
}); //forEach method executes a provided function once for each array element
console.log("Sum using forEach:", forEachLoopSum);

//function in forEach Loop
let forEachLoopProduct = 1;
numbers.forEach(function (num) {
  //the function parameter can contain function(currentValue, index(optional), array(Optional))
  forEachLoopProduct *= num;
});
console.log("Product using forEach with function:", forEachLoopProduct);

//Map is a method that creates a new array by applying a function to each element of the original array
let doubledNumbers = numbers.map((num) => num * 2); // map method is used to create a new array by applying a function to each element of the original array
console.log("Doubled Numbers:", doubledNumbers); //if arrow function is used then the curly braces and return statement can be Optional

//map with function
let squaredNumbers = numbers.map(function (num) {
  //the function parameter can contain function(currentValue, index(optional), array(Optional))
  return num * num;
});
console.log("Squared Numbers using map with function:", squaredNumbers);

//filter is a method that creates a new array with all elements that pass the test implemented by the provided function
let filteredNumbers = numbers.filter((num) => num % 2 === 0); //filter method creates a new array with all elements that pass the test implemented by the provided function
console.log("Filtered Even Numbers:", filteredNumbers);

let sumOfNumbers = numbers.reduce((acc, num) => acc + num, 0); //reduce method executes a reducer function on each element of the array, resulting in a single output value
console.log("Sum of Numbers:", sumOfNumbers);

//multi-dimensional arrays
let matrix: number[][] = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
  [10, 11, 12],
];
console.log("Matrix:", matrix);
console.log("Element at (2,3):", matrix[1][2]); //accessing element

//iterating over multi-dimensional array
console.log("Iterating over matrix:");
for (let row of matrix) {
  for (let value of row) {
    console.log(value);
  }
}

//array destructuring
let [first, second, ...rest] = numbers;
console.log("First:", first);
console.log("Second:", second);
console.log("Rest of the elements:", rest);

//tuples
let tuple: [number, string, boolean] = [1, "Hello", true];
console.log("Tuple:", tuple);
console.log("First Element of Tuple:", tuple[0]);
console.log("Second Element of Tuple:", tuple[1]);
console.log("Third Element of Tuple:", tuple[2]);

//tuple destructuring
let [id, greeting, isActive] = tuple;
console.log("ID:", id);
console.log("Greeting:", greeting);
console.log("Is Active:", isActive);

//modifying tuple
tuple[0] = 2;
tuple[1] = "World";
tuple[2] = false;
console.log("Modified Tuple:", tuple);

//tuple with optional elements
let optionalTuple: [number, string, boolean?] = [3, "Optional"];
console.log("Optional Tuple:", optionalTuple);
optionalTuple.push(true);
console.log("Optional Tuple after adding boolean:", optionalTuple);

//readonly tuple
let readonlyTuple: readonly [number, string] = [4, "Readonly"];
console.log("Readonly Tuple:", readonlyTuple);
//readonlyTuple[0] = 5; //Error: Cannot assign to '0' because it is a read-only property
//tuple methods
let tupleLength = tuple.length;
console.log("Length of Tuple:", tupleLength);
let tupleAsArray = tuple.slice();
console.log("Tuple as Array:", tupleAsArray);
//nested tuples
let nestedTuple: [number, [string, boolean]] = [5, ["Nested", true]];
console.log("Nested Tuple:", nestedTuple);
console.log(
  "Accessing Nested Tuple Elements:",
  nestedTuple[1][0],
  nestedTuple[1][1],
);
//iterating over tuple
console.log("Iterating over Tuple:");
for (let element of tuple) {
  console.log(element);
}
//tuple destructuring with rest
let [numId, ...otherElements] = tuple;
console.log("Num ID:", numId);
console.log("Other Elements:", otherElements);
//function with tuple as parameter
function displayTuple(tup: [number, string, boolean]) {
  console.log(`ID: ${tup[0]}, Message: ${tup[1]}, Active: ${tup[2]}`);
}
displayTuple([10, "Function Tuple", true]);
//function with tuple as return type
function createTuple(): [number, string, boolean] {
  return [20, "Created Tuple", false];
}
let newTuple = createTuple();
console.log("New Tuple from Function:", newTuple);
//spread operator with tuples
let spreadTuple: [number, string, boolean] = [30, "Spread", true];
let newSpreadTuple: [number, string, boolean, number] = [...spreadTuple, 100];
console.log("New Spread Tuple:", newSpreadTuple);
//tuple comparison
let tupleA: [number, string] = [1, "Compare"];
let tupleB: [number, string] = [1, "Compare"];
console.log(
  "Are tuples equal?",
  JSON.stringify(tupleA) === JSON.stringify(tupleB),
);
//tuple with rest elements
let restTuple: [number, ...string[]] = [1, "one", "two", "three"];
console.log("Rest Tuple:", restTuple);
//iterating over rest tuple
console.log("Iterating over Rest Tuple:");
for (let element of restTuple) {
  console.log(element);
}
//tuple with default values
function createDefaultTuple(
  a: number,
  b: string = "Default",
): [number, string] {
  return [a, b];
}
let defaultTuple = createDefaultTuple(5);
console.log("Default Tuple:", defaultTuple);
let customTuple = createDefaultTuple(10, "Custom");
console.log("Custom Tuple:", customTuple);
//tuple type alias
type MyTuple = [number, string, boolean];
let aliasTuple: MyTuple = [42, "Alias", true];
console.log("Alias Tuple:", aliasTuple);
//nested array of tuples
let arrayOfTuples: [number, string][][] = [
  [
    [1, "One"],
    [2, "Two"],
  ],
  [
    [3, "Three"],
    [4, "Four"],
  ],
];
console.log("Array of Tuples:", arrayOfTuples);
//iterating over array of tuples
console.log("Iterating over Array of Tuples:");
for (let tupleArray of arrayOfTuples) {
  for (let tup of tupleArray) {
    console.log(tup);
  }
}
//tuple with union types
let unionTuple: [number | string, boolean] = [100, true];
console.log("Union Tuple:", unionTuple);
unionTuple[0] = "One Hundred";
console.log("Modified Union Tuple:", unionTuple);
//function with tuple and rest parameters
function logTupleAndRest(tup: [number, string], ...rest: any[]) {
  console.log("Tuple:", tup);
  console.log("Rest Parameters:", rest);
}

//some Method()
let arr1: number[] = [-1, 2, -3, 4, 5]; //any one condition should be Satisfied or true
arr1.some((num) => num < 0)
  ? console.log("Array contains negative numbers")
  : console.log("Array does not contain negative numbers");
//Every Method()
let arr2: number[] = [2, 4, 6, 8]; //all the conditions should be satisfied or true
arr2.every((num) => num % 2 === 0)
  ? console.log("All numbers are even")
  : console.log("Not all numbers are even");

let checkElements: number[] = [22, 33, 44, 55, 66];
checkElements.every((num) => num > 0)
  ? console.log("All elements are greater than 0")
  : console.log("Some elements are greater than 0");
