// regular function 
// ---------------------------------------------------------

// 
function calcAgeOne() {
    const age = 2025 - 1991;
    return age;
}
ageOne = calcAgeOne();
console.log(ageOne);

//
function calcAgeTwo(birthYear) {
    const currentYear = 2025;
    return currentYear - birthYear;
}
ageOne = calcAgeTwo(1991);
console.log(ageTwo);


// anonymous function 
// ---------------------------------------------------------

const calcAgeThree = function (birthYear) {
    const currentYear = 2025;
    return currentYear - birthYear;
}

ageThree = calcAgeThree(1991);
console.log((ageThree));

// arrow function 
// ---------------------------------------------------------

const calcAgeFour = (birthYear) => 2025 - birthYear;
ageFour = calcAgeFour(1991);
console.log(ageFour);

//
const calcAgeFive = (birthYear) => {
    const currentYear = 2025;
    const age = currentYear - birthYear;
    const retirementAge = 65;
    return yearsToRetire = retirementAge - age;
}

ageFive = calcAgeFive(1991);
console.log(ageFive);







// ------------------------------------------------------------------------------------------------------
// 7 to 9


// type conversion and type coercion
// type conversion > converting one data type to another data type manually
// type coercion > automatically converts one data type to another data type

// type coercion
// convert 18 from int to string
console.log(18 + '18');
console.log("I am " + 33 + " years old!");

// type conversion
// using Number
console.log(Number('18'));

// NaN : Not a Number
console.log(Number('John'));


// example:
let n = "1" + 1;
n = n - 1;
console.log(n);

// example:
let o = "10" - "4" - "3" - 2 + "5";
console.log(o);