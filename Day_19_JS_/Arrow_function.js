// Arrow function are nameless function and they do not have function keyword

const sum = (a, b) => {
    console.log(a+b);
}
sum(2,5);

const cube = n => {
    console.log(n*n*n);
}
cube(5);

const dummy = () => {
    console.log("Hello");
}
dummy();