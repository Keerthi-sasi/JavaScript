//arithmetic operators
let a = 10;
let b = 20;
console.log(a+b);
console.log(a-b);
console.log(a*b);
console.log(a/b);
console.log(a**b);
console.log(a%b);

//assignment operators
a+=b;
console.log(a);
a-=b;
console.log(a);
a*=b;
console.log(a);
a/=b;
console.log(a);
a**=b;
console.log(a);
a%=b;
console.log(a);

//comparison operators
console.log(10=="10");
console.log(10==="10");
console.log(20!=40);
console.log(20!=="40");
console.log(10<=20);
console.log(10>=67);
console.log(57>80);
console.log(90<52);

//logical operators
let age = 22;
let hasID = true;

console.log(age >= 21 && hasID); 
console.log(age >= 21 || hasID);
console.log(!hasID);

//ternary operator
let voteAge = 20;
let result = voteAge >= 18 ? "Eligible" : "Not Eligible";
console.log(result);

//instaceof operator
let numbers = [10, 20, 30];

console.log(numbers instanceof Array);  // true
console.log(numbers instanceof Object); // true

//Nullish Coalescing Operator
let username = null;
console.log(username ?? "Guest");

//Optional Chaining Operator
let student = {
    name: "Keerthika",
    address: {
        city: "Chennai"
    }
};
console.log(student.address?.city); // Chennai
console.log(student.contact?.phone); // undefined

//bitwise operators
console.log(5 & 1);  // 1
console.log(5 | 1);  // 5
console.log(5 ^ 1);  // 4
console.log(5 << 1); // 10

//unary operators
let x = 10;

console.log(+x);       // 10
console.log(-x);       // -10
console.log(typeof x); // number
console.log(!true);    // false
console.log(~5);       // -6



