// Synchronous

console.log('Proses 1');
console.log('Proses 2');
console.log('Proses 3');
console.log('Proses 4');

// Asynchronous --- Race and non-blocking

// Parallel

console.log('Proses 5');

// setTimeout function

setTimeout(() => {
    console.log('Proses 6');
},5000) // Note: 5000 = 5 seconds

console.log('Proses 7');
console.log('Proses 8');

// Concurrent --- Structured and Blocking in ES5

// Promise --- ES6 asynch. and con.
let con = true
const newPromise = new Promise((resolve, reject) => {
    if (con) {resolve("Success")} else {reject("Failed")}
})

// Promise usage
newPromise
.then((result) => `${result}`)
.then((result2) => `${result2}`)

// async and await

(async () => {
    let result = await newPromise;
    console.log(result);
})();