// introduction to arrays
// -------------------------------------------------

const friends = ['Michael', 'Steven', 'Peter'];
console.log(friends);

const years = new Array(1991, 1984, 2008, 2020);
console.log(years);

console.log(friends[0]);
console.log(friends[1]);
console.log(friends[2]);

console.log(friends.length);
console.log(friends[friends.length -1]); 

// here we are mutating the element of the array 
friends[2] = 'Paul';
console.log(friends);

//
const firstName = "John";
const johnArray = [firstName, "Doe", 2025 - 1991, "programmer", friends]
console.log(johnArray);
console.log(johnArray[4]);
console.log(johnArray[4][1]);

//
const calcAge = function (birthYear) {
    return 2024 -birthYear;
}

const ages = [
    calcAge(1991),
    calcAge(1967),
    calcAge(2002),
    calcAge(2010),
    calcAge(2018),
]

console.log(ages);






// ------------------------------------------------------------------------------------------------------
// 7 to 9



// switch case statement
// --------------------------------------------------------------------------------------------------

// declaring and defining a variable
const day = prompt("Enter the current day: ");

// solved using switch case

switch (day) {
    case "monday":
        console.log(1);
        console.log(2);
        break;

    case "tuesday":
        console.log(3);
        break;

    case "wednesday":
        console.log(4);
       
    case "thursday":
        console.log(5);
        break;

    case "friday":
        console.log(6);
        break;

    case "saturday":


    case "sunday":
        console.log(7);
       
    default:
        console.log(8);
}



// solved using if - else if - else

if (day == "monday") {
    console.log(1);
    console.log(2);

} else if (day == "tuesday") {
    console.log(3);

} else if (day == "wednesday" || day == "thursday") {
    console.log(4);
    console.log(5);

} else if (day == "friday") {
    console.log(6);

} else if (day == "saturday" || day == "sunday") {
    console.log(7);
    console.log(8);

} else {
    console.log(8);
}