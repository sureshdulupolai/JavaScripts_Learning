// introduction to objects
// -------------------------------------------------------------------

// used for structured data
// ------------------------------------------------------------------

const johnDoeArray = [
    "John",
    "Doe",
    2025 - 1991,
    "programmer",
    ["Michael" , "Steven", "Peter"],
];

console.log(johnDoeArray); 



// used for unstructured data
// ------------------------------------------------------------------

// {property: value}
// {} : object literal syntax 

const johnDoeObject = {
    firstName: "John",
    lastName: "Doe",
    age: 2025 - 1991,
    job: "Programmer",
    friends: ["Michael", "Steven", "Peter"],
}

console.log(johnDoeObject);


// using Dot (.) operator
// getting the property from the object
console.log(johnDoeObject.age);

// using the Bracket ([]) operator
// getting the property from the object
console.log(johnDoeObject['firstName']);


// adding the property to an object using the Dot (.) operator
johnDoeObject.location = "Mumbai";
console.log(johnDoeObject);

// adding a property to an object using the Bracket ([]) operator
johnDoeObject['X'] = '@johndoe'
console.log(johnDoeObject);


// mutating the value of the property using the Bracket (.) operator
johnDoeObject.location = 'Portugal';
console.log(johnDoeObject);

// mutating the value of the property using the Bracket ([]) operator
johnDoeObject['X'] = '@doejohn'
console.log(johnDoeObject);

//
// johnDoeObject[`${prompt("Enter first or last:")}` + `Name`] = `${prompt('Enter the value: ')}`;
// console.log(johnDoeObject);

//
console.log(`${johnDoeObject.firstName} has ${johnDoeObject.friends.length} friends`); 




// ------------------------------------------------------------------------------------------------------
// 7 to 9


