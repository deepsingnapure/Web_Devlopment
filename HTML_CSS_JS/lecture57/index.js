// async function getData() {
//     setTimeout(function()   {
//         console.log("i am inside the Timeout block")
//     }, 3000);
// }
// let output = getData();


//console.log("i am outside the Timeout block");

//await -> wait for the promise to resolve or reject
//async -> function which returns a promise implicitly

async function getData() {
    let response = await fetch('https://jsomplaceholder.typicode.com/todos/1');

    console.log(response);
}
getData();
//scenario 1 -> promise resolved
//prepare url/api endpoint
//fetch data from url
//convert that data into json
//print the data