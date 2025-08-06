// for loop
// ----------------------------------------------------------------------------------------------------

for (let i=0; i<=10; i++) {
    console.log(`the value if i is: ${i}`);
}

const johnArray = [
  "John",
  "Doe",
  2025 - 1991,
  "Trainer",
  ["Michael", "Steven", "Peter"],
  true,
];

const typeOne = [];
const typeTwo = [];

for (let i=0; i<johnArray.length; i++) {
    typeOne[i] = typeof johnArray[i];
    typeTwo.push(typeof johnArray[i]);
}

console.log(typeOne);
console.log(typeTwo);


// allow only the string data types

const typeThree = [];
const typeFour = [];

for (let i=0; i<johnArray.length; i++) {
    if (typeof johnArray[i] === 'string') {

        // using an index position here would skip the in-between values which are not matching
        // the given data type with if condition and would keep the position empty
        // hence it is recommended to use the push method
        typeThree[i] = typeof johnArray[i];

        typeFour.push(typeof johnArray[i]);
    }
}

console.log(typeThree);
console.log(typeFour);


// using continue

const typeFive = [];

for (let i=0; i<johnArray.length; i++) {
    if (typeof johnArray[i] !== 'string') continue;
    typeFive.push(typeof johnArray[i]);
}

console.log(`-----------------`);
console.log(typeFive);


// using break

for (let i=0; i<johnArray.length; i++) {
    // terminating the loop when the number data type is encounterd
    if (typeof johnArray[i] === 'number') break;
    console.log(johnArray[i], typeof johnArray[i]);
}