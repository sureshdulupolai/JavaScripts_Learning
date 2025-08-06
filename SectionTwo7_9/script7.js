// basic array operations
// -----------------------------------------------------------------------------------------------------

//
const friends = ["Michael", "Steven", "Peter"];
console.log(friends);

// add elements to the array
friends.push("Gavin");
console.log(friends);

// along with adding the element to the array
// it will also return the length of the array
// adding the element to the end of the array
const lengthFriendsOne = friends.push("Joy");
console.log(friends);
console.log(lengthFriendsOne);

// along with adding the element to the array
// it will also return the length of the array
// adding the element to the beginning of the array
const lengthFriendsTwo = friends.unshift("Vally");
console.log(friends);
console.log(lengthFriendsTwo);

// removes the last element from an array
// returns the popped element from the array into a variable
const removedFriendOne = friends.pop();
console.log(friends);
console.log(removedFriendOne);

// removes the first element from the array
// returns the popped element from the array into a variable
const removedFriendTwo = friends.shift();
console.log(friends);
console.log(removedFriendTwo);

// returns the index position of the element in an array
console.log(friends.indexOf("Steven"));

// returns -1 when the given value is not specified in the array
console.log(friends.indexOf("Bob"));

// returns 'true' or 'false' on the existence of the element in an array
console.log(friends.includes("Steven"));
console.log(friends.includes("Bob"));


// strict equality operator
friends.push(23);
console.log(friends);
console.log(friends.includes("23"));


//
const arrayOne = [1, 2, 3, 4, 5];
console.log(typeof arrayOne);

//
const jsonOne = {'a':1, 'b':2, 'c':3}
console.log(typeof jsonOne);


// joining two arrays would result in a string of elements from the two arrays
const arrayTwo = [1, 2, 3];
const arrayThree = [4, 5, 6];
const arrayFour = arrayTwo + arrayThree;
console.log(arrayFour);

// parsing the string data
const arrayFive = "[10, 20, 30]";
console.log(arrayFive);
console.log(JSON.parse(arrayFive));

//
const arraySix = [100, 200, 300];
console.log(arraySix);
console.log(JSON.stringify(arraySix));


// .json(), works when reading from an api, converting 'string object' into 'json object'
// json.dumps(), is to dump the 'json data' on to a text file in 'string json data' format
// json.loads(), is to load the 'string json data' into 'json data' while reading from a file