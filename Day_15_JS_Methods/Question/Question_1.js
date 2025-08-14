// Write a JavaScript program to get the first n elements of an array. [n can be any positive number].
//     For example: for array [7, 9, 0, -2] and n=3
//     Print, [7, 9, 0]

let arr = [7, 9, 0, -2];
console.log(arr.slice(0, 3));

// Qs2. Write a JavaScript program to get the last n elements of an array. [n can be any
//     positive number].
//     For example: for array [7, 9, 0, -2] and n=3
//     Print, [9, 0, -2]

let arr2 = [7, 9, 0, -2];
let n = 3;
let ans = arr2.slice(arr2.length-n);
console.log(ans);

// Write a JavaScript program to check whether a string is blank or not.
let str = "svwvw";
if(str.length > 0) {
    console.log("Not empty");
}
else {
    console.log("empty");
}

// Qs4. Write a JavaScript program to test whether the character at the given (character)
// index is lower case.
