const square = (n) => (n*n);
console.log(square(5));

let id = setInterval( ()=>{
    console.log("Hello world");
}, 2000);

setTimeout( ()=> {
    clearInterval(id);
}, 10000);