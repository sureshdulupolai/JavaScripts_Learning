// reviewing functions
// --------------------------------------------

const calcAge = function (birthYear) {
    return 2037 - birthYear
}

const calcRetirement = function (age) {
    return 65 - age;
}

const yearUntilRetirement = function (birthYear, firstName) {
    const age = calcAge(birthYear);
    const retirementAge = calcRetirement(age);
    
    if (retirementAge > 0) {
        return `${firstName}, you have ${retirementAge} years to get retired!`;
    
    } else if (retirementAge == 0){
        return `${firstName}, this is your year of retirement`;

    } else {
        return `${firstName}, you have been already retired ${retirementAge * -1} year back!`;
    }
} 

const birthYear = prompt("Enter your birth year: ");
const firstname = prompt("Enter your first name: ");
output = yearUntilRetirement(birthYear, firstname);
console.log(output);




// ------------------------------------------------------------------------------------------------------
// 7 to 9


// logical operators
// boolean logic > and, or, & not

// ------------------------------------------------------------------------------------------------

let ageSix = 65;

console.log(true && true);
console.log(true || false);
console.log((true && true) || (true && true));
// console.log((ageOne > ageTwo) || (ageThree <= ageFour) && (ageFive === 5));
console.log(!ageSix);