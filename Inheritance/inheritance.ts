//inheritance is the process by which one class (called the child class or subclass) can inherit properties and methods from another class (called the parent class or superclass). This allows for code reusability and the creation of a hierarchical relationship between classes. Inheritance promotes the concept of "is-a" relationship, where the child class is a specialized version of the parent class.

//In TypeScript, we can use the 'extends' keyword to create a child class that inherits from a parent class. The child class can override methods of the parent class to provide specific implementations or add new properties and methods to enhance functionality.
//Class Definition
class TrafficRulesIndia {
  red: string;
  yellow: string;
  green: string;
  followLeft: boolean;

  constructor(red: string, yellow: string, green: string, followLeft: boolean) {
    this.red = red;
    this.yellow = yellow;
    this.green = green;
    this.followLeft = followLeft;
  }

  displayRules(): string {
    return `Traffic Rules: Red - ${this.red}, Yellow - ${this.yellow}, Green - ${this.green}, Follow Left - ${this.followLeft}`;
  }

  TrafficCulture(): string {
    return `Traffic culture is diverse and can vary significantly across different regions. It is often characterized by a mix of adherence to traffic rules and a more flexible approach to driving. While some drivers strictly follow traffic regulations, others may exhibit more aggressive or unpredictable behavior on the roads. Traffic congestion is common in urban areas, and it is not uncommon to see vehicles weaving through traffic or ignoring lane discipline. However, there are also efforts to improve traffic management and promote safer driving practices in India through awareness campaigns and stricter enforcement of traffic laws. Overall, the traffic culture in India reflects a blend of traditional norms and modern challenges, making it a unique aspect of the country's transportation landscape.`;
  }
}

class TrafficRulesUS extends TrafficRulesIndia {
  followRight: boolean;
  constructor(
    red: string,
    yellow: string,
    green: string,
    followRight: boolean,
  ) {
    super(red, yellow, green, false); //calling the constructor of the parent class to initialize the inherited properties
    this.followRight = followRight;
  }

  //Method Overriding - Method overriding is a feature of object-oriented programming that allows a child class to provide a specific implementation of a method that is already defined in its parent class. When a method in a child class has the same name, return type, and parameters as a method in the parent class, the child class's method overrides the parent class's method. This means that when the method is called on an instance of the child class, the overridden version in the child class will be executed instead of the version in the parent class. Method overriding is used to achieve runtime polymorphism, allowing for dynamic method dispatch based on the actual type of the object at runtime.
  //this method overrides the displayRules method of the parent class to provide a specific implementation for the TrafficRulesUS class, which includes the followRight property in the output.
  displayRules(): string {
    return `Traffic Rules: Red - ${this.red}, Yellow - ${this.yellow}, Green - ${this.green}, Follow Right - ${this.followRight}`;
  }

  fineCurrencyInUs(): string {
    return `The currency used for traffic fines in the United States is the US Dollar (USD). Traffic fines can vary widely depending on the state and the specific violation, but they are typically paid in US Dollars. The amount of the fine can range from a small fee for minor infractions to significant penalties for more serious offenses. It's important for drivers to be aware of the traffic laws in their specific state, as well as the potential fines associated with violations, to ensure safe and responsible driving.`;
  }
}

let indiaRules = new TrafficRulesIndia("Stop", "Caution", "Go", true);
console.log(indiaRules.displayRules()); // Output: Traffic Rules: Red - Stop, Yellow - Caution, Green - Go, Follow Left - true

let usRules = new TrafficRulesUS("Stop", "Caution", "Go", true); // this uses the constructor from the parent class to initialize the inherited properties and also initializes the followRight property specific to the TrafficRulesUS class.
console.log(usRules.displayRules()); // Output: Traffic Rules: Red - Stop, Yellow - Caution, Green - Go, Follow Right - true

let usRulesRed = usRules.red; //this line demonstrates that the TrafficRulesUS class has access to the red property inherited from the TrafficRulesIndia class, allowing us to retrieve its value and store it in the usRulesRed variable.
console.log("Red Light Rule in US:", usRulesRed); // Output: Red Light Rule in US: Stop

let trafficRulesIndia: TrafficRulesIndia = new TrafficRulesUS(
  "Stop",
  "Caution",
  "Go",
  true,
); //this line demonstrates polymorphism, where a variable of the parent class type (TrafficRulesIndia) can hold a reference to an object of the child class type (TrafficRulesUS). This allows us to treat the usRules object as an instance of the TrafficRulesIndia class, while still retaining access to the overridden displayRules method specific to the TrafficRulesUS class.
console.log(trafficRulesIndia.TrafficCulture()); //this will call the TrafficCulture method of the TrafficRulesIndia class, which is inherited by the TrafficRulesUS class, demonstrating that the child class can access methods defined in the parent class. The output will be the traffic culture description defined in the TrafficRulesIndia class.

//this will call the fineCurrencyInUs method of the TrafficRulesUS class, which is specific to the child class and not defined in the parent class. This demonstrates that while the child class can access methods from the parent class, it can also have its own unique methods that are not available in the parent class. The output will be the description of the currency used for traffic fines in the United States.
//console.log(trafficRulesIndia.fineCurrencyInUs());

//use of super keyword - The super keyword is used in a child class to refer to the parent class. It allows us to call the constructor of the parent class to initialize inherited properties and also to call methods of the parent class from within
class parentClass {
  avgAge: number = 30;
  constructor() {
    console.log(`Parent Class Constructor - Average Age: ${this.avgAge}`);
  }

  displayAge(): void {
    console.log(`Average Age: ${this.avgAge}`);
  }
  familyName(): string {
    return `The family name is Smith.`;
  }
}

class childClass extends parentClass {
  constructor() {
    super(); //used to invoke the constructor of the parent class, ensuring that the avgAge property is initialized properly when an instance of the child class is created. This allows the child class to inherit and utilize the properties and methods defined in the parent class while still being able to add its own functionality if needed.
    console.log("Child Class Constructor");
  }

  displayAge(): void {
    console.log("This is the child class.");
    super.displayAge(); // super method can be used by super to call the displayAge method of the parent class, allowing us to reuse the functionality defined in the parent class while still providing the option to add additional behavior in the child class if needed.
  }
}

let accessClass = new childClass();
accessClass.displayAge(); // Output: Average Age: 30 from the child class.
console.log(accessClass.familyName()); // Output: The family name is Smith.
