// Write a JS program to delete all occurrences of element ‘num’ in a given array.
// Example : if arr = [1, 2, 3, 4, 5, 6, 2, 3] & num = 2
// Result should be arr = [1, 3, 4, 5, 6, 3]

let arr = [1, 2, 3, 4, 5, 6, 2, 3], num = 2;
for(let i=0; i<arr.length; i++) {
    if(num == arr[i]) {
        arr.splice(i,1);
    }
   
}
console.log(arr);



// Write a JS program to find the no of digits in a number.
// Example : if number = 287152, count = 6
let number = 287152;
let a = 0;
while(number > 0) {
    number = Math.floor(number / 10);
    a++;
}
console.log(a);


// Write a JS program to find the sum of digits in a number.
// Example : if number = 287152, sum = 25
 let n = 287152;
 let x = 0;
 let sum = 0;
 while(n>0) {
    x = n%10;
    n = Math.floor(n/10);
    sum += x;
 }
 console.log(sum);

//  Print the factorial of a number n.
//  [Factorial of a number n is the product of all positive integers less than or equal to a
//  given positive integer and denoted by that integer. ]
//  Example :
//  7! (factorial of 7) = 1x2x3x4x5x6x7 = 5040
//  5! (factorial of 5) = 1x2x3x4x5 = 120
//  3! (factorial of 3) = 1x2x3 = 6
//  0! Is always 1
let n2 = 7;
let fact = 1;
for(let i=1; i<=n2; i++) {
     fact *= i;
}
console.log(fact);


// Find the largest number in an array with only positive numbers.
let arr2 = [5, 7, 2, 88,-400];
let curr = 0;
for(let s=0; s<arr2.length; s++) {
    if(arr2[s] > curr) {
        curr = arr2[s];
    } 
}
console.log(curr);