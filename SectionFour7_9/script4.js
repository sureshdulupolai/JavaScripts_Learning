//Promises with .then() and .catch()
// --------------------------------------------------------------------------------------------------


// function that returns a promise

function fetchData(shouldFail) {
    console.log(2);

    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (shouldFail) {
                console.log(3);
                reject('rejected')

            } else {
                console.log(4);
                resolve('resolved');

            }
        }, 3000);
    });
}



// --------------------------------------------------------------------------------------------------

//
console.log(1);

// promised should be resolved: false
// fetchData(false)
//     .then((receivedData) => {
//         console.log(5, receivedData);
//     })
//     .catch((error) => {
//         console.log(6, error);
//     });


// promised should be rejected: true
fetchData(true)
    .then((receivedData) => {
        console.log(5, receivedData);
    })
    .catch((error) => {
        console.log(6, error);
    });


//
console.log(7);
