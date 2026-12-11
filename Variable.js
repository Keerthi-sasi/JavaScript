//Var Declaration
var a = 10;
console.log(a);
//redeclare
var a = 20;
console.log(a);
//reassign
a = 30;
console.log(a);
//hoisting
console.log(b);
var b = 30;

//let declaration
let fname = "Riya";
console.log(fname);
//reassign
fname = "Yamini";
console.log(fname);
//redeclare - different scope
{
    let fname = "Riya";
    console.log(fname);
}
//TDZ
console.log(lname);
var lname = "Suganya";

//const declaration
const num = 50;
console.log(num);
//redeclare - different scope
{
    const num = 40;
    console.log(num);
}

//Const with arrays and objects
const student = {
    name: "Riya",
    age: 22
};
student.name = "Yamini";
console.log(student);

const numbers = [10, 20, 30];
numbers.push(40);
console.log(numbers);

var x;
let y;
console.log(x); // undefined
console.log(y); // undefined
const z = 10; // Initialization is compulsory

//block scope vs function scope
{
    var p = 10;
    let q = 20;
    const r = 30;
}

console.log(p); 
console.log(q); // ReferenceError
console.log(r); // ReferenceError