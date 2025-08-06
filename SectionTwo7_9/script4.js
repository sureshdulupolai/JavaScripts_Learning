// function inside a function
// --------------------------------------------------------------------------------------------------

//
function cutFruitPieces(fruit) {
    return fruit * 4;
}

//
function fruitProcessor(apples, oranges) {
    const applePieces = cutFruitPieces(apples);
    const orangePieces = cutFruitPieces(oranges);

    return juice = `juice with ${applePieces} pieces of apples and ${orangePieces} pieces of oranges...!`;
}

const fp = fruitProcessor(5, 4);
console.log(fp);