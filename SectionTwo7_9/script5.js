// if-else inside function
// ---------------------------------------------------------------------------------------------------

//
const calcAge = function (currentYear, birthYear) {
    return currentYear - birthYear;
}

//
const calcRetirement = function (age) {
    return 65 - age;
}

const yearsUntilRetirement = function (currentYear, birthYear, firstName) {
    const age = calcAge(currentYear, birthYear);
    const retirement = calcRetirement(age);

    if (retirement > 0) {
        return `Hello ${firstName}, you will retire in ${retirement} years from today...!`;
   
    } else {
        return `Hello ${firstName}, you have been already retired ${retirement * -1} years back...!`;
    }
}

// console.log(yearsUntilRetirement(
//     Number(prompt("Enter the current year: ")),
//     Number(prompt("Enter the birth year: ")),
//     prompt("Enter your name: ")
// ));

console.log(yearsUntilRetirement(2025, 1965, "Suresh"));