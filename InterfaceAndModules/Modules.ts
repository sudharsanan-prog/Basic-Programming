//Modules - Modules in TypeScript are a way to organize and encapsulate code into reusable units. They help in managing the scope of variables, functions, and classes, and allow for better code organization and maintainability. Modules can be imported and exported to share functionality across different parts of an application.

//NOTE: In TypeScript, a file is considered a module if it contains at least one import or export statement. This means that you can create modules simply by adding export statements to your code, and then importing those modules in other files as needed.
//NOTE: Modules can export variables, functions, classes, interfaces, and even other modules. This allows you to create a modular architecture for your application, where different parts of the code can be developed and maintained independently.
//NOTE: When importing a module, you can use the import statement to specify the module you want to import and the specific members you want to use from that module. You can also use the default export syntax to export a single member from a module, which can then be imported without using curly braces.
//NOTE: TypeScript supports both CommonJS and ES6 module systems, allowing you to choose the one that best fits your project requirements. CommonJS is commonly used in Node.js applications, while ES6 modules are widely used in front-end development with tools like Webpack and Babel.
//NOTE: Modules help in avoiding naming conflicts by providing a separate scope for variables and functions. This allows you to have multiple modules with the same names without causing issues in your code.
//NOTE: Using modules can improve the maintainability of your code by allowing you to break down complex functionality into smaller, more manageable pieces. It also promotes code reuse and makes it easier to test individual components of your application.

export let countryName = 'India';

export const subtract =  function (a: number, b: number): number {
  return a - b; 
};


