// type conversion and type coercion
// type conversion: converts one type to another type manually (explicitly)
// type coercion: converts one type to another type authomatically (implicitly)
// ---------------------------------------------------------------------------------

// type conversion

console.log(23);
console.log(String(23));

// let input = prompt('Enter a number: ');
// console.log(Number(input)); 

// Nan: cannot string a to number
// let inputStr = prompt('Enter a number: ');
// console.log(Number(inputStr));

//Boolean
let und;
console.log(Boolean(0));
console.log(Boolean(und));
console.log(Boolean(null));
console.log(Boolean({}));
console.log(Boolean([]));
console.log(Boolean(''));

// tyupe coercison
console.log("1991" + 18);
console.log(1991 + "18");
console.log(1991 - "18");
console.log("1991" - 18);
console.log(5 + 2 + 3 + "23" + 5);

let n = "1" + 1;
n = n - 1;
console.log(n);

let op = "10" - "4" - "3" - 2 + "5";
console.log(op);




// ------------------------------------------------------------------------------------------
// 7 to 9


// Primitive Data Types in JS
// ----------------------------------------------------------------------------------------------

// 1. Number
// used for integer and floating point representation

let age = 23;
console.log(age);

let number = 35.67;
console.log(number);


// 2. String
// used for text

let fisrtName = "John";
console.log(fisrtName);


// 3. Boolean
// used for taking decision

let boolAge = true;
console.log(boolAge);


// 4. Undefined
let undef;
console.log(undef);


// 5. null
// also means empty value

let emptyValue = null;
console.log(emptyValue);
