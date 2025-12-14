//compile time error
// console.log(a;

//run time error
// console.log(x);

// try{
//     console.log("The Try block start here");
//     console.log(x);
//     console.log("The try block end here");
// }
// catch(e)
// {
//     console.log("I am in the catch block");
//     console.log("Your Error is here: ",e);
// }
// finally{
//     console.log("I will run every thing, i am the final block");
// }

let errorCode = 100;
if(errorCode == 100){
    throw new Error("Invalid Json");
}