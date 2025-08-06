// used for ordered data
// ---------------------------------------------------------------------------------------------------

const johnArray = [
    "John",
    "Doe",
    2025 - 1991,
    "Trainer",
    ["Michael", "Steven", "Peter"],
];

console.log(johnArray);


// used for unstructured data
// ---------------------------------------------------------------------------------------------------

// { property:value }
// {} > object literal

const johnObject = {
    firstName: "John",
    lastName: "Doe",
    age: 2025 - 1991,
    profession: "Trainer",
    friends: ["Michael", "Steven", "Peter"],
}

// using .(Dot) operator
// getting the property from the object
console.log(johnObject.firstName);

// using [](Bracket) operator
// getting the property from the object
console.log(johnObject["firstName"]);

// adding a property:value pair to the object using the dot operator
johnObject.location = "Mumbai";
console.log(johnObject);

// adding a property:value pair to the object using the bracket operator
johnObject['X'] = '@johndoe';
console.log(johnObject);


// updating the value of a property using the dot operator
johnObject.location = "Portugal";
console.log(johnObject);

// updating the value of a property using the bracket operator
johnObject["X"] = "@doejohn";
console.log(johnObject);


// 'John has 3 friends, and his best friend is Michael!'
console.log(`${johnObject.firstName} has ${johnObject.friends.length} friends, and his best friend is ${johnObject.friends[0]}!`);