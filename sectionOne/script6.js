'use statics'
let hasDriversLicense = false;
const passTest = true;

if (passTest) {
    hasDriverLicense = true;
    console.log('executed!');
    console.log(hasDriverLicense);
}


// ------------------------------------------------------------------------------------------------
// 7 to 9


// strings
// ------------------------------------------------------------------------------------------------

const firstName = "John";
const profession = "Programmer";
const birthYear = 1991;
const presentYear = 2025;

const johnProfileOne = "I am " + firstName + " a " + (presentYear - birthYear) + " years old " + profession + "!";
console.log(johnProfileOne);

// string literals / format string
const johnProfileTwo = `I am ${firstName} a ${presentYear - birthYear} years old ${profession}!`;
console.log(johnProfileTwo);


// string with multiple lines

console.log(
    "string \n\
    with \n\
    multiple \n\
    lines"
);


// string with multiple lines using string literal

console.log(`
    string
    with
    multiple
    lines
`);