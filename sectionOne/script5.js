// conditional operator
// ------------------------------------------

const age = 18;
age >= 25? console.log('one'): console.log('two');

let commute = age >= 18 ?'drive' : 'cycle';
console.log(commute);

console.log(`You should be ${age >= 18 ? 'driving': 'cycling'}`);

let context = age >= 18 
    ? age >= 25 
        ? console.log("You should be driving  a Truck")
        : console.log("You should driving a car")
    : console.log("You should driving a cycle");
console.log(context);

    

// --------------------------------------------------------------------------------------------------
// 7 to 9

// 3 different ways of defining and declaring variables in javascript
// let, var, const
// --------------------------------------------------------------------------------------

// re-defining a varibale with var is possible

var x = 5;
console.log(x);

x = 7;
console.log(x);


// re-defining a variable with let is possible

let y = 9;
console.log(y);

y = 11;
console.log(y);


// re-defining a variable with const is not possible

const z = 13;
console.log(z);

// z = 15;
// console.log(z);


// re-declaring a variable with var is possble

var a;
var a;

// re-declaring a variable with let is not possible

let b;
// let b;


// re-declaring a variable with const is not possible
// when you use const you have to declare and define it at the same time

const c = 5;
// const c = 7;




// block scope with var, let, and const
// --------------------------------------------------------------------------------------

// a. var
// does not have block scope
// it follows the function scope

var temp_one = 10
console.log(temp_one);
{
    var temp_one = 20;
    console.log(temp_one);
}
console.log(temp_one);


// b. let
// has block scope
// it follows the function scope

let temp_two = 100;
console.log(temp_two);
{
    let temp_two = 200;
    console.log(temp_two);
}
console.log(temp_two);


// c. const
// has block scope
// it follows the function scope

const temp_three = 1000;
console.log(temp_three);
{
    const temp_three = 2000;
    console.log(temp_three);
}
console.log(temp_three);

