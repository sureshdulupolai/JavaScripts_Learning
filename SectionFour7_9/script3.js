// fetch() with .then()
// ----------------------------------------------------------------------------------------------------

//
function fetchData() {
    console.log(2);
   
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(3);
            resolve(4);        
        }, 3000);
    });
}



// ----------------------------------------------------------------------------------------------------

//
console.log(1);

//
fetchData().then((receivedData) => {
    console.log(5, receivedData);
});

//
console.log(6);