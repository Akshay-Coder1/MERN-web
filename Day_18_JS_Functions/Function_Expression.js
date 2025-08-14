let sum = function(a, b) {
    return a+b;
}
// sum(2,5);
console.log(sum(2,5));

let hello = function() {
    console.log("hello");
}
hello = function() {
    console.log("Namaste");
}
hello();