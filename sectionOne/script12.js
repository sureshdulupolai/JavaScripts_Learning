// basicc array operations (methods)
// -------------------------------------------------


//
const friends = ['Michael', 'Steven', 'peter'];
console.log(friends);

// add's an element to the end pf the array 
friends.push('Paul');
console.log(friends);

// along with adding new elements to the array 
// it return the length of the array when assigned to a variable
const newLength =   friends.push('Simon');
console.log(friends);
console.log(newLength);

// add's the element to the begining of the array 
friends.unshift('Noel');
console.log(friends);

//along with adding new element to the beginning of the array
// it return the length of the array when assigned to a variable
const newLengthTwo = friends.unshift('Joshua');
console.log(friends);
console.log(newLengthTwo);

//removes the last element of the array
friends.pop();
console.log(friends);

// collecting the pooped element 
const poppedElement = friends.pop();
console.log(friends);
console.log(poppedElement);

// removes the element form the  begining of the array 
friends.shift();
console.log(friends);

// collecting the shifted element
const shiftedElement = friends.shift();
console.log(friends);
console.log(shiftedElement);

// returns the index position of the element in an array 
console.log(friends.indexOf("Steven"));

// return -1 if a value is not present in the array
console.log(friends.indexOf('Bob'));

// maintains strict equality
// will return -1
friends.push(23);
console.log(friends.indexOf('23')); 

// returns 'true' or 'false' on the existence of the elements
console.log(friends.includes('Steven'));
console.log(friends.includes('Bob'));

// de-serialization : json.loads()
let strgArray = "[1, 2, 3, 4, 5]"
const strgToArr = JSON.parse(strgArray);
console.log(strgToArr);

// serialization : json.dumps()
let array = [10, 20, 30, 40, 50];
const arrToStrg = JSON.stringify(array);
console.log(arrToStrg);

// the result is the string of all the elements in an array seperated by comma
arrOne = [15, 25, 35];
arrTwo = [17, 27, 37];
const stringElements = arrOne + ',' + arrTwo;
console.log(stringElements);

// using the 'split()' method
const listElements = stringElements.split(',');
console.log(listElements); 


//
const johnDoeArray = [
    "John",
    "Doe",
    2025 - 1991,
    "Programmer",
    ["Michael", "Steven", "Peter"],
];

console.log(johnDoeArray.toString());
console.log(johnDoeArray.toLocaleString());
console.log(JSON.stringify(johnDoeArray));




// ------------------------------------------------------------------------------------------------------
// 7 to 9



// conditional operator (ternary operator)
// -------------------------------------------------------------------------------------------------

// defining a variable
const age = 15;

// conditional statement
age >= 18 ? console.log(1) : console.log(2);


// defining functions

function functionOne() {
    console.log(100);
}

function functionTwo() {
    console.log(200);
}

// conditional operator using functions
age >= 18 ? functionOne() : functionTwo();


// conditional operator using a variable
const commute = age >= 18 ? "drive" : "cycle";
console.log(commute);


// conditional operator using string literal
console.log(`I should be ${age >= 18 ? "driving" : "cycling"}`);