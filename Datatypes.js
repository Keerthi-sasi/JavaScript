//primitive datatype
let name = "Keerthika";
let age = 21;
let isStudent = true;
let salary;
let address = null;
let bigNumber = 12345678901234567890n;
let id = Symbol("empId");

console.log(typeof name);
console.log(typeof age);
console.log(typeof isStudent);
console.log(typeof salary);
console.log(typeof address);
console.log(typeof bigNumber);
console.log(typeof id);

//non primitive datatype
let student = {
    name: "sahana",
    age: 22
};

let numbers = [10, 20, 30];

function greet() {
    console.log("Hello");
    return "Hai";
}

console.log(student);
console.log(numbers);
console.log(greet());

//typeof operator
console.log(typeof "Good Morning");
console.log(typeof 100);
console.log(typeof true);
console.log(typeof undefined);
console.log(typeof {});
console.log(typeof []);
console.log(typeof function () { });
console.log(typeof null);

//dynamic typing
let value = 100;
console.log(typeof value); 
value = "Hello";
console.log(typeof value); 
value = true;
console.log(typeof value); 

//type conversion
let a = "100";
console.log(Number(a));  
console.log(String(200)); 
console.log(Boolean(1)); 
console.log(parseInt("25.5")); 
console.log(parseFloat("25.5")); 