// functions
//-----------------------------------------------------------------

// function is defined without parameters
function logger() {
    console.log(`this is inside the logger function!`);
}

// this is a call to the function
logger();
logger();
logger();

// logs the data iside logger function and returns undefined
console.log(logger());


// function is defined  with parameter
function fruitProcessor(apples, oranges) {
    const juice = `juice with ${apples} apples and ${oranges} oranges!`;
    return juice;
}

// value is passed to a variable
// values passed are called as arguments to the function
const drink = fruitProcessor(3, 5);
console.log(drink);

// value is logged directly
// values passed are called as arguments to the function
console.log(fruitProcessor);




// ------------------------------------------------------------------------------------------------------
// 7 to 9


// decision making instruction
// ---------------------------------------------------------------------------------------------------

// ---------------------------------------------------------------------------------------------------  

let x = 5;

if (x == 5) {
    console.log('5');
}

if (x == 7) {
    console.log('7');
}

// ---------------------------------------------------------------------------------------------------

if (x == 5) {
    console.log('51');
   
} else {
    console.log('52');
   
}


// ---------------------------------------------------------------------------------------------------

if (x == 5) {
  console.log("51");
  let variable = 20;
  console.log(variable);
 
} else {
  console.log("52");
  let variable = 21;
  console.log(variable);
 
}


// ---------------------------------------------------------------------------------------------------

x = prompt("Enter the value of x: ")

if (x == 5) {
    console.log(100);
   
} else if (x == 7) {
    console.log(200);
   
} else if (x == 9) {
    console.log(300);
   
} else {
    console.log(400);
   
}