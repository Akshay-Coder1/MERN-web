// Qs1. Square and sum the array elements using the arrow function and then find the average of the array.

let arr1 = [1, 4, 6, 3, 2];
let square = arr1.map( (el)=> (el*el));
console.log(square);

let s = 0;
let sum = square.reduce( (s, el) => s+el);
console.log(sum);

let avg = sum / arr1.length;
console.log(avg);

// Qs2. Create a new array using the map function whose each element is equal to the
// original element plus 5.

let arr = [2, 7, 4, 6, 4];
let newarr = arr.map( (el) => {
    return el + 5;
});
console.log(newarr);