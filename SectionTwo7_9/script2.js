// functions
// ------------------------------------------------------------------------------------------------


// defining a function without arguments

function logger() {
    console.log("This is a logger function....!");
}


// calling a function

logger();
logger();
logger();



// defining a function with arguments

function fruitProcesor(apples, oranges) {
    const juice = `This is a juice with ${apples} apples and ${oranges} oranges`;
    console.log(juice);
   
    return juice;
}

console.log(fruitProcesor(5, 4))

const juiceOne = fruitProcesor(7, 5);
console.log(juiceOne);