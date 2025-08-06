// regular function
// ----------------------------------------------------------------------------------------------------

//
function calcAgeOne(birthYear) {
    const age = 2025 - birthYear;
    return age;
}

const ageOne = calcAgeOne(1991);
console.log(ageOne);


// anonymous function
// ----------------------------------------------------------------------------------------------------

//
const calcAgeTwo = function (birthYear) {
    const age = 2025 - birthYear;
    return age;
}

const ageTwo = calcAgeTwo(1992);
console.log(ageTwo);


// arrow function
// ----------------------------------------------------------------------------------------------------

//
// returning a single line doesn't need 'return' keyword in arrow function
// no need to use brackets while defining a single statement
// an arrow function is useed as a callback function
// an arrow function can be defined as an argument in anotheer function
const calcAgeThree = (birthYear) => 2025 - birthYear;
const calcThree = calcAgeThree(1993);
console.log(calcThree);