// equality operator and inequality operator
// -------------------------------------------------------------

let age = 18;

// '===' : strict equality operator
// value and data type must be the same 

if (age === 18) console.log('one');
if (age === '18') console.log('two');

// '==' : loose equality operator
// only vlaue must be the same 

if (age === 18) console.log('three');
if (age === '18') console.log('four');



// '===' : strict inequality operator
// value and data type must be the same 

if (age !== 18) console.log('five');
if (age !== '18') console.log('six');

// '==' : loose inequality operator
// only vlaue must be the same 

if (age !== 18) console.log('seven');
if (age !== '18') console.log('eight');



// --------------------------------------------------------------------------------------------------
// 7 to 9
// operators
// -----------------------------------------------------------------------------------------------

// 1.
// typeof

let undef;
let boolAge = false;

console.log(typeof true);
console.log(typeof 23);
console.log(typeof "John");
console.log(typeof undef);
console.log(typeof boolAge);


// 2.
// arithmatic : subtraction

const present = 2025;
const ageJohn = present - 1991;
const ageJennie = present - 2001;

console.log("The age of John is: ", ageJohn);
console.log("The age of Jennie is: ", ageJennie);


// 3. arithmatic : multiplication
console.log(2 * 3);


// 4. arithmatic : division
console.log(2 / 3);


// 5. arithmatic : exponential
console.log(2 ** 3);


// 3. arithmatic : addition

// when it is a number, it will act like the arithmatic operator
console.log(2 + 3);

//  when it is a string, it will perform string concatenation
console.log("a" + "b");

// example:
console.log("2" + "1");

// example:

// '+' will convert an integer to a string
console.log(2 + "1");

// example:
console.log("2" + 1);

// example:
console.log("2" + "1" + 1 + 2);

// example:
console.log("2" + "1" + 1 + 2 + 3);

// example:

// '-', '*', '/' will convert string number to an integer number
console.log("2" + "1" + 1 - 2 + 3);