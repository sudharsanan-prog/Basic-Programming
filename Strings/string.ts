//Strings
//Definition: A string is a sequence of characters used to represent text.
//Strings are immutable, meaning once created, they cannot be changed.


//Single Quote String
let singleQuoteString: string = 'Hello, World!';
//Double Quote String
let doubleQuoteString: string = "TypeScript is awesome!";
//Backtick String (Template Literal)
let backtickString: string = `Welcome to TypeScript programming.`;

console.log("Single Quote String:", singleQuoteString);
console.log("Double Quote String:", doubleQuoteString);
console.log("Backtick String:", backtickString);    

//String Interpolation using Template Literals - backtick String was used to interpolate the variables
let PersonName: string = "Alice";
let age: number = 30;
let interpolatedString: string = `My name is ${PersonName} and I am ${age} years old.`;
console.log("Interpolated String:", interpolatedString);

//String Methods
let sampleString: string = "  TypeScript String Methods  ";
console.log("Original String:", `"${sampleString}"`);

//trim method removes whitespace from both ends of a string
let trimmedString: string = sampleString.trim();
console.log("Trimmed String:", `"${trimmedString}"`);
let StartTrimmedString: string = sampleString.trimStart();
console.log("Start Trimmed String:", `"${StartTrimmedString}"`);
let EndTrimmedString: string = sampleString.trimEnd();
console.log("End Trimmed String:", `"${EndTrimmedString}"`);

//toUpperCase method converts a string to uppercase letters
let upperCaseString: string = trimmedString.toUpperCase();
console.log("Uppercase String:", `"${upperCaseString}"`);

//toLowerCase method converts a string to lowercase letters
let lowerCaseString: string = trimmedString.toLowerCase();
console.log("Lowercase String:", `"${lowerCaseString}"`);

//substring method extracts characters from a string between two specified indices
let substringString: string = trimmedString.substring(0, 10);
console.log("Substring (0-10):", `"${substringString}"`);

//replace method replaces occurrences of a specified value with another value in a string
let replacedString: string = trimmedString.replace("String", "Methods");
console.log("Replaced String:", `"${replacedString}"`);

//split method splits a string into an array of substrings based on a specified separator
let splitStringArray: string[] = trimmedString.split(" ");
console.log("Split String Array:", splitStringArray);

//charAt method returns the character at a specified index in a string
let charAtIndex5: string = trimmedString.charAt(5);
console.log("Character at Index 5:", `"${charAtIndex5}"`);

//indexOf method returns the index of the first occurrence of a specified value in a string
let indexOfString: number = trimmedString.indexOf("String");
console.log("Index of 'String':", indexOfString);

//concat method concatenates two or more strings
let concatenatedString: string = trimmedString.concat(" is powerful.");
console.log("Concatenated String:", `"${concatenatedString}"`);

//length property returns the length of a string
let stringLength: number = trimmedString.length;
console.log("Length of Trimmed String:", stringLength);

//String Comparison
let stringA: string = "TypeScript";
let stringB: string = "typescript";
let areStringsEqual: boolean = stringA === stringB; //case-sensitive comparison
console.log(`Are "${stringA}" and "${stringB}" equal?`, areStringsEqual);
let areStringsEqualIgnoreCase: boolean = stringA.toLowerCase() === stringB.toLowerCase(); //case-insensitive comparison
console.log(`Are "${stringA}" and "${stringB}" equal (ignore case)?`, areStringsEqualIgnoreCase);

//StartsWith and EndsWith
let startsWithType: boolean = trimmedString.startsWith("Type");
let endsWithMethods: boolean = trimmedString.endsWith("Methods");
console.log(`Does the string start with "Type"?`, startsWithType);
console.log(`Does the string end with "Methods"?`, endsWithMethods);


//String Concatenation
let sayHi: string = "Hello, ";
let withName: string = "Bob";
let fullGreeting: string = sayHi + withName;
console.log("Full Greeting:", fullGreeting);

//Using += operator for concatenation
let message: string = "Welcome";
message += " to TypeScript!";
console.log("Message after += concatenation:", message);

//String Searching
let searchString: string = "TypeScript is a typed superset of JavaScript.";
let searchTerm: string = "typed";
let isTermPresent: boolean = searchString.includes(searchTerm);
console.log(`Is the term "${searchTerm}" present in the string?`, isTermPresent);

//String Conversion
let numValue: number = 100;
let booleanValue: boolean = true;
let numToString: string = numValue.toString();
let boolToString: string = booleanValue.toString();
console.log("Number to String:", numToString);
console.log("Boolean to String:", boolToString);

//String Padding - meaning to add characters - (0) to the beginning or end of a string to reach a certain length
let padString: string = "5";
let paddedStartString: string = padString.padStart(3, "0");
let paddedEndString: string = padString.padEnd(3, "0");
console.log("Padded Start String:", paddedStartString);
console.log("Padded End String:", paddedEndString);

//String Repeat
let repeatString: string = "Ha! ";  
let repeatedString: string = repeatString.repeat(3);
console.log("Repeated String:", repeatedString);
//Note: All string methods return a new string and do not modify the original string, as strings are immutable in TypeScript.
