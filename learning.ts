//functions
function addThreeNumbers(a:number,b:number,c?:number){
    return a + b + (c || 0);
}

console.log(addThreeNumbers(5,15));
console.log(addThreeNumbers(5,15,25));


function combinedTypes(a:number,b:number,c?:string){
return `The mark scored by student is ${a+b} named ${c||'name not provided'}`;    
}

console.log(combinedTypes(40,50));
console.log(combinedTypes(40,50,'John Doe'));


//getting the sum of all numbers in an array
let arr:number[] = [10,20,30,40,50];

let resultSumArr = arr.reduce((acc, num) => acc + num, 0);//acc acts as a cumulative total and the num acts as the current element being processed in the array, 0 is the initial value of the accumulator
console.log("Sum of array elements using reduce in function:", resultSumArr);

let resultSumArr2  = arr.reduce(function(acc,num){ //it is an anonymous function
    return acc + num;
})
console.log("Sum of array elements using reduce with function:", resultSumArr2);

function addAllNumbers(arr:number[]){
    let sum = 0;
    for(let j = 0;j < arr.length;j++){
        sum += arr[j];
    }
    return sum;
}

addAllNumbers(arr);
console.log("Sum of all numbers in array using function:", addAllNumbers(arr));