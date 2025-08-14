let arr1 = [1, 2, 3, 4];
//  Map
let arr2 = arr1.map( (el) => {
    return el*el;
});
console.log(arr2);

//  Filter
let even = arr1.filter( (el) => {
    return (el % 2) == 0;
})
console.log(even);

let odd = arr1.filter( (el) => {
    return (el % 2) != 0;
})
console.log(odd);


//  Every
let a = [1,2,3,4].every( (el) => {return el % 2 == 0});
let b = [2,4].every( (el) => (el % 2 == 0));
console.log(a);
console.log(b);

// some
let c = [1,2,3,4].some( (el) => {return el % 2 == 0});
let d = [2,4].some( (el) => (el % 2 == 0));
console.log(c);
console.log(d);

//  Reduce
let result = [1,2,3,4,5].reduce( (res, el) => {
    return res+el;
});
console.log(result);

//  find maximum number from the array
let arr = [10,2,5,3,9,3,6,4,7];
let max = -1;
let ans2 = arr.reduce( (max, el) => {
    if(max < el) {
        return el;
    } else {
        return max;
    }
});
console.log(ans2);

let min = arr.reduce( (min, el) => {
    if(min > el) {
        return el;
    } else {
        return min;
    }
});
console.log(min);

//  Spread
let arra = [5, 6, 2, 4 , 1 , 0, -1,6, 3, 2, 5, 7, 7];
console.log(Math.min(...arra));

console.log(..."Hello World");
let s = [1, 4, 6, 9, 8, 7];
console.log(s);
console.log(...s);

// spread for Array literals
let x = [1,3, 4,5,6,3,4,2,22];
let newx = [...x];
console.log(newx);

let ch = [..."hello"];
console.log(ch);

let even2 = [2,4];
let odd2 = [1,3];
console.log(...even2, ...odd2);
