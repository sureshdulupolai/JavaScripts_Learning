// function calling other function
// ----------------------------------------------------------------

function cutFruitPieces(fruit) {
    return fruit * 4;
}

function fruitProcessor(apples, oranges) {
    const applePieces = cutFruitPieces(apples);
    const orangePieces = cutFruitPieces(oranges);

    const juice = `juice with ${applePieces} pieces of apples and ${orangePieces} pieces of oranges`;
    return juice;
}

console.log(fruitProcessor(5, 3));
console.log(fruitProcessor());





// ------------------------------------------------------------------------------------------------------
// 7 to 9



// the truthy and the falsy values
// boolean data type

console.log(Boolean(0));
console.log(Boolean(""));
console.log(Boolean(undefined));
console.log(Boolean(null));
console.log(Boolean(NaN));
console.log(Boolean({}));   // true: use length attribute to check whether the object is empty or not
console.log(Boolean([]));   // true: use length attribute to check whether the array is empty or not
console.log(Boolean("John"));

// loose equality operator '=='
// strict equality operator '==='
// loose inequality operator '!='
// strict inequality operator '!=='


// will not check the data type

if ('18' == 18) console.log(1);
if (18 == 18) console.log(2);
if ('18' == '18') console.log(3);


// will check the data type

if ('18' === 18) console.log(4);
if (18 === 18) console.log(5);
if ("18" === "18") console.log(6);


// will not check the data type

if ('23' != 15) console.log(7);
if ("23" != "23") console.log(8);


// will check the data type

if ("23" !== "23") console.log(9);
if ("23" !== 23) console.log(10);