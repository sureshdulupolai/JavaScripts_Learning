const result = fetch(`https://api.exchangerate-api.com/v4/latest/USD`);
console.log(result);  // Promise { <pending }


// fetch is an asynchronous function
// it returns a promise object which represents the http response
// at this time the promise is still pending, promising the user that it will return some data
// to get the data from the promise, you need to resolve teh promise by using .then or await


fetch(`https://api.exchangerate-api.com/v4/latest/USD`) // promise (pending)
    .then((response)  => response.json())  // parsing the body // response object // headers and other statuses
    .then((data) => console.log(data))  // this is the actual data returned in json format

async function fetchData() {
  const response = await fetch(`https://api.exchangerate-api.com/v4/latest/USD`); // fetch: promise (pending) // await fetch: response object
  const data = await response.json(); // parsing the body // response object // headers and other statuses
  console.log(data); // this is the actual data returned in json format
}