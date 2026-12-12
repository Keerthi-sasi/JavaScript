//if statement
let a = 7;
let b = 8;
if (a > b) {
    console.log("A is greatest");
}
else {
    console.log("B is greater");
}

//if-else statement
let age = 18;
if (age >= 18) {
    console.log("Eligible to vote");
}
else {
    console.log("Not eligible to vote");
}

let year = 2004;
if (year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0)) {
    console.log("Leap Year");
} else {
    console.log("Not Leap Year");
}

//if-else-if ladder
let salary = 30000;
let experience = 5;
let bonus;

if (experience >= 10) {
    bonus = salary * 20 / 100;
} else if (experience >= 5) {
    bonus = salary * 10 / 100;
} else if (experience >= 2) {
    bonus = salary * 5 / 100;
} else {
    bonus = 0;
}
console.log("Bonus:", bonus);
console.log("Total Salary:", salary + bonus);

//nested if 
age = 22;
let hasLicense = true;

if (age >= 18) {
    if (hasLicense) {
        console.log("Can drive");
    } else {
        console.log("Need driving license");
    }
} else {
    console.log("Not eligible to drive");
}

//switch statement
let day = 3;
switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursday");
        break;
    case 5:
        console.log("Friday");
        break;
    case 6:
        console.log("Saturday");
        break;
    case 7:
        console.log("Sunday");
        break;
    default:
        console.log("Invalid Day");
}


let n1 = 20;
let n2 = 10;
let operator = "+";

switch (operator) {
    case "+":
        console.log("Addition:", n1 + n2);
        break;
    case "-":
        console.log("Subtraction:", n1 - n2);
        break;
    case "*":
        console.log("Multiplication:", n1 * n2);
        break;
    case "/":
        console.log("Division:", n1 / n2);
        break;
    case "%":
        console.log("Modulus:", n1 % n2);
        break;
    default:
        console.log("Invalid Operator");
}
