// introduction to arrays
// -----------------------------------------------------------------------------------------------------

// creating an array using []
const friends  = ["Michael", "Steven", "Peter"];
console.log(friends);

// creating an array using the Array class
const years = new Array(1991, 1984, 2008, 2020);
console.log(years);

// indexing
console.log(friends[0]);
console.log(years[1]);

//  length of the array
console.log(friends.length);
console.log(years.length);

// to get the last element of the array
console.log(friends[friends.length - 1]);

// mutating an array
friends[1] = "Noel";
console.log(friends);

// an array can contain different data types, expressions, and arrays itself  
const firstName = "John";
const johnProfile = [firstName, "Doe", 2025 - 1991, "Trainer", friends];
console.log(johnProfile);

//
const firstFriend = johnProfile[4][0];
console.log(firstFriend);

// using a function inside an array
const calcAge = function (birthYear) {
    return 2025 - birthYear;
}

const birthYears = [1990, 1967, 2002, 2010, 2018];

const ages = [
  calcAge(birthYears[0]),
  calcAge(birthYears[1]),
  calcAge(birthYears[2]),
  calcAge(birthYears[3]),
  calcAge(birthYears[4]),
];

console.log(ages);
