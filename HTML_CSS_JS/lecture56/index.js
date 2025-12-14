

// let firstPromise = new Promise((resolve, reject) => {
// 	// resolve immediately (or replace with your async logic)
// 	setTimeout(() => resolve('resolved'), 0);
// });

let promise1 = new Promise((resolve, reject) => {
    let success = false; // Simulate success or failure
    if (success) {  
        resolve('Promise fulfilled');
    }
    else {
        reject('Promise rejected');
    }

});
promise1.then(value => console.log(value)
).catch(err => console.error(err));