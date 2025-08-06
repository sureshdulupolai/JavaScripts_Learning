let js = 'amazing';
console.log(js);

// using console.log()
// --------------------------------------

console.log(40 + 2 + 9 - 3 / 2);
console.log('Js is Amazing');
console.log('23');
console.log(45 / 2);

// variable console.log()
// -------------------------------------------

let firstName = 'John'
console.log(firstName);


// variable name converstion
// -------------------------------------------

// allowed 
let first;

// allowed
// camel case
let firstPersoName;

// allowed
// _ are allowed
let john_maria;

// not allowed
// integer is not allowed
// let 3years

// not allowed
// special char are not allowed
// let john&maria;

// not allowed
// reserved keywords
// let new = 27; 

// not allowed
// reserved keyword
// let function = 27; 

// allowed
// canuse _ or $ begore reserved keyword
let _new = 27;
let $new = 27;

let_function = 27;
let $function = 27;

// name is also a reserved eyword
// but, yet doesn't throw an error
// but following good programming practice 
// it is recommended not to use it as a variable name
let name = 'legend';
console.log(name);

// for constants that never change 
// the convention to use is to write 
// all the letters of a variable in uppercase 
const PI = 3.14;
const E = 2.71; 


// data tupe in js
// ---------------------------------------

// 1. Num 
// used for integer and float numbers
let age = 23;
console.log(age);

let years = 23.5;
console.log(years);

// 2. String
// used for text 
let fName = 'John';
console.log(fName);

// 3. Boolean
// used for taking decision

let yes = true;
console.log(yes);

let no = false;
console.log(no);

// 4. Undefined
let variable;
console.log(variable); 

// 5. null 
// also means empty value
let emptyValue = null;
console.log(emptyValue);

// operators
// --------------------------------------------

// typeof
console.log(typeof true);
console.log(typeof no);
console.log(typeof 23);
console.log(typeof fName);
console.log(typeof (23 - 10));

// arithmatic - subtraction

const now = 2025;
const ageJohn = now - 1991;
console.log(ageJohn);

// arithmatic - multiplication
console.log(ageJohn * 2);

// // arithmatic - division
console.log(ageJohn / 2);

// arithmatic - exponential
console.log(ageJohn ** 3);

// arithematic - addition
console.log(5 + 2);

// concatenation
console.log("Alex" + " " + "The" + " " + "Legend");

// assignment
let x = 10 + 5;

// x = x + 10
x += 10

//x = x - 10
x -= 10

// x = x / 10
x /= 10

// x = x * 10
x *= 10

// x = x ** 10
x **= 10

// increment by 1
x++;

// decrement by 1
x--;

// comparision operators
// greater than
console.log(5 > 2);

// less than
console.log(2 > 5);

// greater than equal to
console.log(5 >= 2);

// less than equal to
console.log(2 >= 5); 

// loose equality and inequality operator
// will be done later 

//
console.log((5 - 2) > (7 + 4));
console.log(5 - (2 > 7) + 4);

// multiple declarations on the same line 
let a, b;

// assignment to multiple variable 
a = b = 25 - 10 - 5;
console.log(a);
console.log(b);


// difference between  var, let, and const
// ----------------------------------------------------

// declaareation and re-declaration

// can be re-declared
var u;
var u;
console.log(u);

// re-declaration and definition
var u =10;
console.log(u);

// can be re-defined
u = 20;
u = 30;
console.log(u);


// cannot be re-declared
// let v;
// let v;

// can be declared just once
let v;

// cab be de-defined
v = 40;
v = 50;
console.log(v);


// connot be just declared 
// needs to be declared and defined
// const w;

//cannot be re-declared and re-defined
// const w = 60;
// const w = 70;

// can be re-declared and re-defined just once
const w = 80;

// cannot be just defined 
// w = 90;
// console.log(w);

// cannot be re-defined
// w = 90;
// w = 95;
// console.log(w);



// block scope and function scope 
var d = 10;
{
    var d = 20
}
console.log(d);

// has block scope
var e = 30;
{
    let e = 40;
}
console.log(e);

// const has block scope
const f = 50;
{
    const f = 60;
}
console.log(f);

// typeof

let var_name;
console.log(typeof "John");
console.log(typeof var_name);
console.log(typeof null);
console.log(typeof {});
console.log(typeof 1991);
console.log(typeof []);


// string literals
// ----------------------------------------

const fN = "John";
const prof = 'Programmer';
const birthYear = 1991;
const currentYear = 2025;

const profileOne = "I am" + " " + fN + ", " + "a"  + " " 
    + (currentYear - birthYear) + " " + "years old" + " " + prof + "!"
console.log(profileOne);

const profileTwo = `I am ${fN} a ${currentYear - birthYear} year old ${prof}!`;
console.log(profileTwo);



// string with multiple lines
console.log("\n\
    string \n\
    with \n\
    multiple \n\
    lines"); 

// string with multiple lines
// using string literals
console.log(`
    string
    with
    multiple
    lines`); 

// decision making instruction
// -------------------------------------------

if (2 < 5) {
    console.log('this is working!');
}
//
if (false) {
    console.log('this is inside if block');    
} else {
    console.log('this is inside else block!');
}

//
if (false) {
    console.log('this is if block');    

} else if(true) {
    console.log('this is else if block!');
    
} else {
    console.log('this is elase block');
}


// 
const johnBirthYear = 1991;
const sarahBirthYear = 2015;
const presentYear = 2025; 
const drivingSkillsJohn = false;
const drivingSkillsSarah = true;

if ((presentYear - johnBirthYear) >= 18 && drivingSkillsJohn) {
    console.log(`John is eligible for a driver's licence!`);    
} 

if ((presentYear - sarahBirthYear) >= 18 || drivingSkillsSarah) {
    console.log(`Sarah is eligible for a driver's licence!`);    
}
// 
console.log('❤️');

//
if (true) {
    const variable = 10;
    console.log(variable);
}

