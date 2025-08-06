// callback function
// --------------------------------------------------------------------------------------------------

function fetchData(callback) {
    console.log(2);

    setTimeout(() => {
        console.log(3);
        callback(4)  
    }, 3000);
   
}


// --------------------------------------------------------------------------------------------------

console.log(1);

fetchData((receivedData) => {
    console.log(5, receivedData);
});

console.log(6);