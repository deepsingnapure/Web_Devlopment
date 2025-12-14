
function fun1()
{
    console.log("Hello Duniya");
}

fun1();

function getSum(num1,num2){
    let sum = num1+num2;
    console.log("Sum is:", sum);
}
getSum(2,2);

function getAverage(num1,num2){
    let average = (num1+num2)/2;
    console.log("Average is:",average);
}
getAverage(5,6);

function getReturn(a,b,c){
    let sum = a+b+c;
    return sum;
}
let sum=getReturn(1,2,3);
console.log("Sum of 3 num is:",sum);