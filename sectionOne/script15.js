// for loop
// --------------------------------------------

//
for (i =0; i <= 10; i++) {
    console.log(i);
};

//
const johnDoeArray = [
    "John",
    "Doe",
    2025 - 1991,
    "programmer",
    ["Michael" , "Steven", "Peter"],
    true,
];

//
const dataTypeOne = []; 
const dataTypeTwo = [];

for (index=0; index < johnDoeArray.length; index++){
    dataTypeOne[index] = typeof johnDoeArray[index];
    dataTypeTwo.push(typeof johnDoeArray[index]);
};

console.log(dataTypeOne);
console.log(dataTypeTwo);

// 
const dataTypeThree = [];
const dataTypeFive = [];
for (index=0; index < johnDoeArray.length; index++){
    if (typeof johnDoeArray[index] === 'string') {
        // since the value at index position 2 is a number in 'johnDoeArray'
        // it skips the entry of the value at index position 2 in 'dataTypeFive'
        dataTypeFive[index] = typeof johnDoeArray[index];
        dataTypeThree.push(typeof johnDoeArray[index]);
    } 
};
console.log(dataTypeThree);
console.log(dataTypeFive);


// 
const dataTypeFour = [];
for (index=0; index < johnDoeArray.length; index++){
    if (typeof johnDoeArray[index] !== 'string') 
        continue;
    dataTypeFour.push(typeof johnDoeArray[index])

};
console.log(dataTypeFour);

// for inside for
// ------------------------------------------------------

for (let block= 1; block <=5; block++) {
    console.log(`This is block ${block}`);

    for (let element=1; element<=5; element++){
        console.log(`This is element ${element}`);
        
    };
    
};







// ------------------------------------------------------------------------------------------------------
// 7 to 9



